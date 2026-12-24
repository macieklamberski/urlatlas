import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A wiki is known only by its markup, so its feeds are built on the script URL and claimed on no
// host. The query form answers under clean URLs, path info and the bare script alike.
const groupRegex = /^\p{Lu}[\p{L}\d_]*(?:-[\p{L}\d_]+)*$/u

// A page is named `{group}.{page}` or `{group}/{page}` in `n`, or in the path after the script. A
// group opens with a capital, so the first such segment ends the script path.
const pages = urlRows([
  { key: 'page', main: '{scheme}://{host}{/base*}?n={group}.{page}' },
  { key: 'page', main: '{scheme}://{host}{/base*}?n={group}/{page}' },
  { key: 'page', main: '{scheme}://{host}{/base*}?n={group}' },
  { key: 'page', main: '{scheme}://{host}{/base*}/{group}{/tail*}', checks: { group: groupRegex } },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
])

export const pmwiki = definePageUrls(pages, { lenient: { textCase: true } })
