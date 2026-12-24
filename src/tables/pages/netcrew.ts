import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Section feeds are named by internal ids the page URL does not carry, so only the home page is
// read. A section page links its own feed.
const pages = urlRows([
  { key: 'home', main: '{scheme}://{host}/index.html' },
  { key: 'home', main: '{scheme}://{host}' },
  // Every template loads its search script and its styles from `/ssi/` at the site root.
  { key: 'script', main: '{scheme}://{host}/ssi/js/search-trend.js' },
  { key: 'stylesheet', main: '{scheme}://{host}/ssi/css{/tail*}' },
])

export const netcrew = definePageUrls(pages, { lenient: { textCase: true } })
