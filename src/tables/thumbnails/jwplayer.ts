import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// A playlist id answers 404 on the poster route.
const thumbnails = urlRows([
  { key: 'media', main: '{scheme}://cdn.jwplayer.com/v2/media/{mediaId}/poster.jpg' },
])

export const jwplayer = defineTable(thumbnails)
