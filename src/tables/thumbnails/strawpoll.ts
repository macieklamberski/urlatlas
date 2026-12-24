import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const thumbnails = urlRows([
  { key: 'poll', main: '{scheme}://cdn.strawpoll.com/images/polls/previews/{pollId}-c.png' },
])

export const strawpoll = defineTable(thumbnails)
