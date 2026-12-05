import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// Book Creator's oEmbed writes the reader as `/{userId}/{bookId}`, which is also the book's page. A
// third segment names a page of the book, which the reader opens at. The reader answers 308 from
// http, and from a trailing slash through `/lb/` back onto the book.
const embeds = pageRows([
  { key: 'book', main: 'https://read.bookcreator.com/{userId}/{bookId}/{pageId}' },
  { key: 'book', main: 'https://read.bookcreator.com/{userId}/{bookId}' },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { trailingSlash: true },
}

export const bookcreator = /* @__PURE__ */ defineTable(embeds, embedOptions)
