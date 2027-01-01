import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.meneame.net', 'meneame.net'] }

// The id a story's comments feed takes is only in the page. A user page has no feed.
const pages = urlRows([
  { key: 'community', main: '{scheme}://www.meneame.net/m/{community}{/tail*}' },
  { key: 'story', main: '{scheme}://www.meneame.net/story/{story}{/tail*}' },
  { key: 'home', main: '{scheme}://www.meneame.net{/tail*}' },
])

export const meneame = definePageUrls(pages, { hosts, lenient: { textCase: true } })
