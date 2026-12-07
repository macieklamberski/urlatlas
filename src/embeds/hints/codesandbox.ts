import type { EmbedHintUrls } from '../../types.js'

export const codesandboxHintUrls: EmbedHintUrls = {
  // Spelled out: a `www.` src 301s to the apex, so every message arrives from here.
  origin: 'https://codesandbox.io',
  // Without it the editor posts a constant 500, whatever it holds.
  params: { autoresize: '1' },
}
