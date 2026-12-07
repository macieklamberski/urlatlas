import type { EmbedHintUrls } from '../../types.js'

export const rutubeHintUrls: EmbedHintUrls = {
  // Compared as a string: only exactly true flips the player's flag.
  // A start the browser refuses it retries muted, drawing an unmute button over the video.
  autoplayParams: { autoplay: 'true' },
}
