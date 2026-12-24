import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.v2ex.com', 'v2ex.com'] }

// The home page narrows to a tab by the `tab` query, on any path no row above reads.
const pages = urlRows([
  { key: 'node', main: '{scheme}://www.v2ex.com/go/{node}{/tail*}' },
  { key: 'member', main: '{scheme}://www.v2ex.com/member/{username}{/tail*}' },
  { key: 'tab', main: '{scheme}://www.v2ex.com{/tail*}?tab={tab}' },
  { key: 'home', main: '{scheme}://www.v2ex.com{/tail*}' },
])

export const v2ex = definePageUrls(pages, { lenient: { textCase: true } })
