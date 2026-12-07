import type { EmbedHintUrls } from '../../types.js'

export const kalturaHintUrls: EmbedHintUrls = {
  // The player reads its options from the `flashvars[...]` namespace, not a bare `autoPlay`.
  // Out of a url the key reads `flashvars%5BautoPlay%5D`.
  autoplayParams: { 'flashvars[autoPlay]': 'true' },
}
