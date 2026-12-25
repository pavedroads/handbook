// Starts a browser without a window. Is there none, one sentence says how to get it, and nothing stays open.
import { chromium, type Browser } from 'playwright-core'

export async function start(channel = process.env.CHANNEL): Promise<Browser> {
  try { return await chromium.launch(channel ? { channel } : {}) } catch (error) {
    if (!/Executable doesn't exist|is not found at/.test(String(error))) throw error
    throw new Error(channel
      ? `This computer has no browser "${channel}". Leave CHANNEL out, or name one that is there, such as CHANNEL=chrome npm run look.`
      : 'There is no browser to look with. Get one once, a small one without a window: npx playwright-core install chromium-headless-shell. Or take the Chrome that you have: CHANNEL=chrome npm run look.')
  }
}
