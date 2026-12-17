import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { page: digitsRegex }

// A theme or plugin asset sits under the site root, as `/blog/usr/themes/default/style.css`, so its
// URL gives the root every page is read under. The home page and its later pages serve the posts
// feed, and a site without URL rewriting routes every page through `/index.php`.
const pages = urlRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/usr/themes{/tail*}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/usr/plugins{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php' },
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php/page/{page}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/index.php/page/{page}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}/index.php{/directory*}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}/index.php{/path*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/page/{page}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/page/{page}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/directory*}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}' },
])

export const typecho = definePageUrls(pages, { checks, lenient: { textCase: true } })
