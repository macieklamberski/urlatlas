import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// Each store serves the card on its own reader host, `{verb}.amazon.{store tld}`, as
// `read.amazon.co.uk` or `lesen.amazon.de`, and answers only for a book it sells.
const readerHosts = { exact: [/^[^.]+\.amazon\.(?:com|[a-z]{2}|com\.[a-z]{2}|co\.[a-z]{2})$/] }

// The card is the frame the oEmbed answer writes, on the store host that names the book.
const embeds = urlRows([
  {
    key: 'book',
    main: '{scheme}://{host}/kp/card?asin={asin}',
  },
])

// A card keeps no parameter its rows do not name.
const embedOptions = {
  hosts: readerHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, trailingSlash: true },
}

export const kindle = /* @__PURE__ */ defineTable(embeds, embedOptions)
