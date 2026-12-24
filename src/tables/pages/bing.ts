import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Unverified: cn.bing.com redirects to www.bing.com outside China, so its feed was never read.
export const hosts = { exact: ['bing.com', 'cn.bing.com', 'www.bing.com'] }

const pages = urlRows([
  { key: 'search', main: '{scheme}://{host}/search?q={query}' },
  { key: 'news', main: '{scheme}://{host}/news/search?q={query}' },
])

export const bing = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
