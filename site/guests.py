"""How a page of a team's wiki is read. Nobody checked it first, so it brings words, links and pictures, and nothing that a browser or our build could run.

As a part of the reader (zensical.toml names it) it takes away, for every page below teams/<team>/, what lets a page bring HTML or attributes of its own.
Whatever looks like HTML then comes out as plain words. After that it looks at what was made, and lets only what is on the list below go on to the site.

As a program it reads pages just as the site will, and says for each one what may not be in it, its headings, and where its links lead:
    python guests.py SETTINGS < {"teams/checkout/refunds.md": "# refunds ..."}"""

import json
import re
import signal
import sys
import time
from html.parser import HTMLParser

from markdown import Extension
from markdown.extensions.toc import slugify
from markdown.inlinepatterns import InlineProcessor
from markdown.postprocessors import Postprocessor
from markdown.preprocessors import Preprocessor
from markdown.treeprocessors import Treeprocessor
from zensical.extensions.context import ContextPreprocessor

GUEST = re.compile(r"teams/[^/]+/.")

# ---------------------------------------------------------------- what may go on to the site: each tag with its attributes, and what may stand in them
ANY = re.compile(r"[^\x00-\x08]*", re.S)
# The look of the site writes a title into the page as HTML when the mouse rests on it. So a title is words, without any sign that could begin a tag.
WORDS = re.compile(r"([^<>&\x00-\x08]|&(?!#|\w+;))*", re.S)
BOX = "note|abstract|info|tip|success|question|warning|failure|danger|bug|example|quote"
SAY = {
    "a": {"href": ANY, "title": WORDS, "class": re.compile("headerlink")},
    "img": {"src": ANY, "alt": WORDS, "title": WORDS},
    "ol": {"start": re.compile(r"\d{1,9}")},
    "ul": {"class": re.compile("task-list")},
    "li": {"class": re.compile("task-list-item")},
    "label": {"class": re.compile("task-list-control")},
    "input": {"type": re.compile("checkbox"), "disabled": re.compile("|disabled"), "checked": re.compile("|checked")},
    "th": {"style": re.compile("text-align: (left|center|right);")},
    "td": {"style": re.compile("text-align: (left|center|right);"), "class": re.compile("linenos|code")},
    "table": {"class": re.compile("highlighttable")},
    "div": {"class": re.compile(rf"admonition ({BOX})|(language-[\w+#.-]+ )?highlight|linenodiv|toc")},
    "details": {"class": re.compile(BOX), "open": re.compile("|open")},
    "p": {"class": re.compile("admonition-title")},
    "code": {"class": re.compile(r"highlight|language-[\w+#.-]+")},
    "span": {"class": re.compile(r"[a-z][a-z0-9]{0,3}( [a-z][a-z0-9]{0,3}(-[A-Z][A-Za-z]*)+)*|filename|toctitle|task-list-indicator|normal|special")},
    "pre": {}, "blockquote": {}, "strong": {}, "em": {}, "del": {}, "br": {}, "hr": {}, "thead": {}, "tbody": {}, "tr": {}, "dl": {}, "dt": {}, "dd": {}, "summary": {},
    **{f"h{n}": {"id": re.compile(r"[a-z0-9][a-z0-9_-]*")} for n in range(1, 7)},
}
SINGLE = ("img", "input", "br", "hr")


def leads(address: str) -> str:
    """What a browser does with an address: "site", "page" for one of ours, or the word that begins it, such as javascript."""
    seen = re.sub(r"[\t\r\n]", "", address).strip("".join(map(chr, range(33))))
    if re.match(r"https?://[^/?#\\\s@]+([/?#]|$)|mailto:[^\s:/]+$", seen, re.I):
        return "site"
    if re.match(r"[/\\]{2}", seen):
        return "//"
    return "page" if not re.match(r"[^/?#]*:", seen) else seen.split(":")[0].lower()[:20]


class Look(HTMLParser):
    """Reads what was made as a browser does. `wrong` holds everything that is not on the list."""

    def __init__(self, text: str):
        super().__init__(convert_charrefs=True)
        self.wrong, self.links, self.open, self.first, self.plain = [], [], [], None, ""
        self.feed(text)
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag not in SAY:
            self.wrong.append(("html", f"<{tag}>"))
        for name, value in attrs:
            rule = SAY.get(tag, {}).get(name)
            if rule is None:
                self.wrong.append(("html", f"{name}="))
            elif not rule.fullmatch(value or ""):
                self.wrong.append(("box", value or "") if name == "class" else ("title", value or "") if name in ("title", "alt") else ("html", f"{name}="))
            elif name in ("href", "src"):
                self.links.append([tag, value or ""])
                if leads(value or "") not in ("site", "page"):
                    self.wrong.append(("link", value or ""))
                elif tag == "img" and leads(value or "") != "page":
                    self.wrong.append(("picture", value or ""))
        if tag not in SINGLE:
            self.open.append(tag)
            if len(self.open) == 80:
                self.wrong.append(("deep", ""))

    def handle_endtag(self, tag):
        if tag in self.open:
            while self.open.pop() != tag:
                pass
        if tag == "p" and self.first is None and self.plain.strip():
            self.first = self.plain.strip()

    def handle_data(self, data):
        if self.first is None and "p" in self.open:
            self.plain += data

    def handle_comment(self, data):
        self.wrong.append(("html", "<!--"))

    handle_decl = handle_pi = unknown_decl = handle_comment


# ---------------------------------------------------------------- the reader, without what a guest may not use
heard: list | None = None  # the program below collects here. While the site is built nobody does, and anything wrong stops the page


def tell(wrong: list) -> None:
    if heard is not None:
        heard.extend(wrong)
    elif wrong:
        raise ValueError(f"a page of a wiki brings something that may not be on the site: {wrong[0]}")


class Comments(Preprocessor):
    """A comment is a note to oneself, and GitHub hides it too. Code in a fence was taken out before, so a comment that is shown as an example stays."""

    def run(self, lines):
        return re.sub(r"^ {0,3}<!--(?:(?!-->).)*-->[ \t]*$", "", "\n".join(lines), flags=re.S | re.M).split("\n")


class Comment(InlineProcessor):
    def handleMatch(self, m, data):
        return "", m.start(0), m.end(0)


class Words(Treeprocessor):
    """All HTML that somebody typed is still here, letter for letter, because nothing took it for HTML."""

    def run(self, root):
        texts = []

        def walk(element):
            if element.tag in ("code", "pre"):
                return
            texts.append(element.text or "")
            for child in element:
                walk(child)
                texts.append(child.tail or "")

        walk(root)
        tell([("html", tag) for text in texts for tag in re.findall(r"<[a-zA-Z/!?][^<>]*>", text)])


class Last(Postprocessor):
    def run(self, text):
        tell(Look(text).wrong)
        return text


# Every part of the reader that we have looked at. A new version of it with one more stops here, until somebody says whether a guest may use it.
KNOWN = {
    "preprocessors": "rendering_context normalize_whitespace fenced_code_block guest_comments",
    "blockprocessors": "empty indent code hashheader setextheader hr olist ulist quote reference paragraph table admonition defindent deflist details",
    "inlinePatterns": "backtick escape reference link image_link image_reference short_reference short_image_ref autolink automail linebreak guest_comment entity em_strong",
    "treeprocessors": "inline prettify unescape toc indent-highlight task-list guest_words",
    "postprocessors": "raw_html amp_substitute unescape guest_last",
}


class Guest(Extension):
    def extendMarkdown(self, md):
        self.md = md
        context = ContextPreprocessor.from_markdown(md)
        if context and GUEST.match(context.page.path.replace("\\", "/")):
            md.registerExtension(self)

    def reset(self):
        """Comes after every other part has put itself in."""
        md = self.md
        parts = {"preprocessors": md.preprocessors, "blockprocessors": md.parser.blockprocessors, "inlinePatterns": md.inlinePatterns, "treeprocessors": md.treeprocessors, "postprocessors": md.postprocessors}
        for part, name in (("preprocessors", "html_block"), ("blockprocessors", "markdown_block"), ("inlinePatterns", "html"), ("treeprocessors", "attr_list")):
            parts[part].deregister(name, strict=False)
        md.preprocessors.register(Comments(md), "guest_comments", 24)
        md.inlinePatterns.register(Comment(r"<!--.*?-->", md), "guest_comment", 90)
        md.treeprocessors.register(Words(md), "guest_words", 1)
        md.postprocessors.register(Last(md), "guest_last", -100)
        # No heading gets a name that a part of the page itself has: those begin with a line below.
        md.treeprocessors["toc"].slugify = lambda value, between: slugify(value, between).strip("_-") or "part"
        for part, registry in parts.items():
            new = [item.name for item in registry._priority if item.name not in KNOWN[part].split()]
            if new:
                raise ValueError(f"The reader has a new part, {', '.join(new)}. Say in site/guests.py whether a wiki may use it")


def makeExtension(**settings):
    return Guest(**settings)


# ---------------------------------------------------------------- the program
def main() -> None:
    sys.path.insert(0, __file__.rsplit("/", 1)[0])
    import guests
    from zensical.collectors.references import references
    from zensical.config import parse_config
    from zensical.markdown.render import render

    def slow(*_):
        raise TimeoutError

    parse_config(sys.argv[1])
    signal.signal(signal.SIGALRM, slow)
    out, spent = {}, {}
    for path, text in json.load(sys.stdin).items():
        # A page has five seconds, and a wiki thirty. Whoever makes theirs slow stops nobody else.
        wiki, began = path.split("/")[1] if GUEST.match(path) else "", time.monotonic()
        guests.heard, said = [], {"wrong": [], "headings": [], "links": [], "made": [], "first": ""}
        try:
            if spent.get(wiki, 0) > 30:
                raise TimeoutError
            signal.setitimer(signal.ITIMER_REAL, 5)
            page = render(text, path, path)
            seen = Look(page["content"])
            said["made"], said["first"] = seen.links, seen.first or ""

            def walk(items):
                for item in items:
                    said["headings"].append({"id": item["id"], "level": item["level"], "says": item["title"]})
                    walk(item["children"])

            walk(page["toc"])
            for one in references(text.encode()):
                span = lambda part: [part.start, part.end] if part else None
                said["links"].append({"is": type(one).__name__, "kind": getattr(one, "kind", ""), "at": span(one), "words": span(getattr(one, "text", None)), "to": span(getattr(one, "href", None)), "id": span(getattr(one, "id", None))})
        except TimeoutError:
            guests.heard.append(("slow", ""))
        except Exception as error:
            guests.heard.append(("broken", type(error).__name__))
        finally:
            signal.setitimer(signal.ITIMER_REAL, 0)
            spent[wiki] = spent.get(wiki, 0) + time.monotonic() - began
        said["wrong"] = guests.heard
        out[path] = said
    print(json.dumps(out))


if __name__ == "__main__":
    main()
