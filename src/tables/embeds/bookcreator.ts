import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// Book Creator's oEmbed writes the reader as `/{userId}/{bookId}`, which is also the book's page. A
// third segment names a page of the book, which the reader opens at. The reader answers 308 from
// http, and from a trailing slash through `/lb/` back onto the book.
// `nopreview` opens the book without the card that shows its description, unless it is `false`.
const readerQuery = '{?nopreview}'

const embeds = embedRows([
  { key: 'book', main: `https://read.bookcreator.com/{userId}/{bookId}/{pageId}${readerQuery}` },
  { key: 'book', main: `https://read.bookcreator.com/{userId}/{bookId}${readerQuery}` },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { trailingSlash: true },
}

export const bookcreator = defineEmbedUrls(embeds, embedOptions)
