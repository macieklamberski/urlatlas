import type { EmbedHintUrls } from '../../types.js'

export const flickrHintUrls: EmbedHintUrls = {
  // With no size in its query, embedr serves every slide at 2048 px and loads them all at once.
  sizeParams: { width: 'width', height: 'height' },
}
