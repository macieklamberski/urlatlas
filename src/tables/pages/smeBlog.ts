import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['blog.sme.sk'] }

// The site's feed reads as the home page.
const pages = urlRows([
  { key: 'home', main: '{scheme}://blog.sme.sk', aliases: ['{scheme}://blog.sme.sk/rss'] },
  { key: 'blog', main: '{scheme}://blog.sme.sk/{username}{/tail*}' },
])

export const smeBlog = definePageUrls(pages)
