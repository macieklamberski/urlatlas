import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

// Each store serves the card on its own reader host, `{verb}.amazon.{store tld}`, as
// `read.amazon.co.uk` or `lesen.amazon.de`, and answers only for a book it sells.
const storeDomainCheck = getBrandDomainCheck('amazon')

const isReaderHost = (host: string): boolean => {
  return storeDomainCheck(host.slice(host.indexOf('.') + 1))
}

const readerHosts = { exact: [isReaderHost] }

// The card is the frame the oEmbed answer writes, on the store host that names the book.
const embeds = embedRows([
  {
    key: 'book',
    main: 'https://{host}/kp/card?asin={asin}',
  },
])

const embedOptions = {
  hosts: readerHosts,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, trailingSlash: true },
}

export const kindle = defineEmbedUrls(embeds, embedOptions)
