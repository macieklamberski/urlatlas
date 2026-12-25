import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// From version 2, a page loads its bundles from the site root or from another host the site sets, so
// only a link on the site's own host names the root. Version 1 has no such bundles. A site in
// another language than its default has a root of its own, as `/fr/`.
const pages = urlRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/assets/css/styles.{hash}.css' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/assets/js/main.{hash}.js' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/assets/js/runtime~main.{hash}.js' },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const docusaurus = definePageUrls(pages, { lenient: { textCase: true } })
