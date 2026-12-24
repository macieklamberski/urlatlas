import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// The `m` suffix is the medium thumbnail of the image. An album's cover is another image with an
// id of its own, so an album has no thumbnail row.
const thumbnails = urlRows([{ key: 'image', main: '{scheme}://i.imgur.com/{id}m.jpg' }])

export const imgur = defineTable(thumbnails)
