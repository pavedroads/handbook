// A decision answers six questions, each below its own heading. Whoever leaves one out has not decided it yet.
export const questions = ['What we do', 'Why', 'What else we looked at', 'Who decided it', 'Since when', 'When we look again']

/** Says what is missing in a page about a decision, or nothing. */
export function unanswered(file: string, body: string): string[] {
  const answers = new Map(body.split(/^## /m).slice(1).map(part => {
    const [heading, ...text] = part.split('\n')
    return [heading!.trim(), text.join('\n').trim()]
  }))
  return questions.filter(question => !answers.get(question)).map(question => `docs/${file}: "${question}" is empty or missing. Write what you know, also "nothing, because".`)
}
