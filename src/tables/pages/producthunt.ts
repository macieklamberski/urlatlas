import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['producthunt.com', 'www.producthunt.com'] }

const pages = urlRows([
  { key: 'product', main: '{scheme}://www.producthunt.com/products/{slug}{/tail*}' },
  { key: 'topic', main: '{scheme}://www.producthunt.com/topics/{topic}' },
  { key: 'home', main: '{scheme}://www.producthunt.com{/tail*}' },
])

export const producthunt = definePageUrls(pages, {
  lenient: { trailingSlash: true, textCase: true },
})
