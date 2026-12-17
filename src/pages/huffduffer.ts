import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = { exact: ['huffduffer.com', 'www.huffduffer.com'] }

// A username reads in any letter case: `/BlueTyson/rss` and `/bluetyson/rss` serve the same feed.
export const checks = { id: digitsRegex }

const pages = urlRows([
  { key: 'home', main: '{scheme}://huffduffer.com' },
  { key: 'popular', main: '{scheme}://huffduffer.com/popular{/tail*}' },
  { key: 'search', main: '{scheme}://huffduffer.com/search{/tail*}?q={query}' },
  { key: 'search', main: '{scheme}://huffduffer.com/search{/tail*}' },
  { key: 'collective', main: '{scheme}://huffduffer.com/{username}/collective{/tail*}' },
  { key: 'related', main: '{scheme}://huffduffer.com/{username}/{id}/related{/tail*}' },
  { key: 'huffduff', main: '{scheme}://huffduffer.com/{username}/{id}{/tail*}' },
  { key: 'profile', main: '{scheme}://huffduffer.com/{username}{/tail*}' },
])

export const huffduffer = definePageUrls(pages, { checks, lenient: { textCase: true } })
