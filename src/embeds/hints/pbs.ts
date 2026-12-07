import type { EmbedHintUrls } from '../../types.js'

export const pbsHintUrls: EmbedHintUrls = {
  // The player reads `autoplay` as true for the string `true` alone, so `autoplay=1` stays paused.
  autoplayParams: { autoplay: 'true' },
}
