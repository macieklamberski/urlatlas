import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// A file's preview lives in its data centre, as its embed does, so a build writes `.com` unless it
// selects the `eu` or `in` variant.
const thumbnails = urlRows([
  {
    key: 'file',
    variant: 'com',
    main: '{scheme}://previewengine.zohoexternal.com/thumbnail/WD/{fileId}?size=l',
  },
  {
    key: 'file',
    variant: 'eu',
    main: '{scheme}://previewengine.zohopublic.eu/thumbnail/WD/{fileId}?size=l',
  },
  {
    key: 'file',
    variant: 'in',
    main: '{scheme}://previewengine.zohoexternal.in/thumbnail/WD/{fileId}?size=l',
  },
])

export const zohoworkdrive = defineTable(thumbnails)
