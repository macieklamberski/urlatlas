import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['togetter.com', 'www.togetter.com'] }

const pages = urlRows([
  { key: 'user', main: '{scheme}://togetter.com/id/{username}{/tail*}' },
  { key: 'recent', main: '{scheme}://togetter.com/recent{/tail*}' },
  { key: 'home', main: '{scheme}://togetter.com{/tail*}' },
])

export const togetter = definePageUrls(pages, { lenient: { textCase: true } })
