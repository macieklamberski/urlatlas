import type { EmbedHintUrls } from '../../types.js'

export const foxnewsHintUrls: EmbedHintUrls = {
  // The player reads the literal `true` and ignores every other value.
  // The player starts unmuted, and muted is a separate rule the bare `autoplay` does not carry.
  autoplayParams: { autoplay: 'true' },
}
