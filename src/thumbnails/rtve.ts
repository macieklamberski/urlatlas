import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// Audio and video are two id spaces with one grammar, so each kind has its own letter.
const thumbnails = urlRows([
  { key: 'video', main: 'https://img.rtve.es/v/{id}/' },
  { key: 'audio', main: 'https://img.rtve.es/a/{id}/' },
])

export const rtve = defineTable(thumbnails)
