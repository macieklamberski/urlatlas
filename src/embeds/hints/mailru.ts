import type { EmbedHintUrls } from '../../types.js'

export const mailruHintUrls: EmbedHintUrls = {
  // The player reads autoplay off its flashVars for truth, and refuses the start on a mobile user
  // agent whatever the value says.
  autoplayParams: { autoplay: '1' },
}
