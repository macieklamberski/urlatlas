import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// Any server segment serves the photo, so `/0/` stands in for the photo's own server. A wrong
// secret answers 410.
const thumbnails = urlRows([
  { key: 'photo', main: 'https://live.staticflickr.com/0/{photoId}_{secret}_b.jpg' },
])

export const flickr = defineTable(thumbnails)
