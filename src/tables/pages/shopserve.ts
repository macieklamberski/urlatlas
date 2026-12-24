import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Every desktop page links its news entries, categories and theme images under /hpgen/HPB/, on a
// shop's own domain too, so such a link gives the root the feed is built under.
const pages = urlRows([{ key: 'asset', main: '{scheme}://{host}{/base*}/hpgen/HPB{/tail*}' }])

export const shopserve = definePageUrls(pages, { lenient: { textCase: true } })
