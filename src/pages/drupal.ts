import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// Without clean URLs, the query of the site names the path of a page, as `?q=node/12`.
const pages = urlRows([
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}?q={path}' },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const drupal = definePageUrls(pages)
