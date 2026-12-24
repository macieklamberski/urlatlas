import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// An id that names no video answers a 5 KB png placeholder.
const thumbnails = urlRows([
  { key: 'video', main: '{scheme}://puui.qpic.cn/qqvideo_ori/0/{vid}_496_280/0' },
])

export const tencent = defineTable(thumbnails)
