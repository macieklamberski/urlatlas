import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Every page loads the site's bundles from the site root, so a link to one names the root. A site
// in another language than its default has a root of its own, as `/fr/`.
const pages = urlRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/assets/css/styles.{hash}.css' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/assets/js/main.{hash}.js' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/assets/js/runtime~main.{hash}.js' },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const docusaurus = definePageUrls(pages, { lenient: { textCase: true } })
