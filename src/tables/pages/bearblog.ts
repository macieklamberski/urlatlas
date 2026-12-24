import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['bearblog.dev'] }

// The apex shows the trending posts of every blog. A blog narrows its posts to a tag by `q`.
const pages = urlRows([
  { key: 'discover', main: '{scheme}://bearblog.dev{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}?q={tag}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const bearblog = definePageUrls(pages, { hosts, lenient: { textCase: true } })
