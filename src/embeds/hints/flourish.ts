import type { EmbedHintUrls } from '../../types.js'

export const flourishHintUrls: EmbedHintUrls = {
  // Kept off the minted src: under `auto=1` the chart clips its axis labels and credit line.
  // `auto=1` switches the height reporting on, and without it the frame posts nothing at all.
  params: { auto: '1' },
}
