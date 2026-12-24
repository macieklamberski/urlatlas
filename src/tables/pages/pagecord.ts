import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['pagecord.com'] }

// A page filtered by `?tag=` links the feed under the same filter.
const pages = urlRows([
  { key: 'tag', main: '{scheme}://{host}{/tail*}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const pagecord = definePageUrls(pages, { hosts, lenient: { textCase: true } })
