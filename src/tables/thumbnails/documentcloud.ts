import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const thumbnails = urlRows([
  {
    key: 'document',
    main: '{scheme}://s3.documentcloud.org/documents/{documentId}/pages/{slug}-p1-normal.gif',
  },
])

export const documentcloud = defineTable(thumbnails)
