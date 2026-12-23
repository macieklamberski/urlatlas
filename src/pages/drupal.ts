import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// Without clean URLs, the query of the site names the path of a page, as `?q=node/12`. The feed of
// a page is `/feed` or `/rss.xml` behind that path, and the feed of the site is `rss.xml` alone.
const pages = urlRows([
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/',
    aliases: ['{scheme}://{host}{/base*}/?q=rss.xml'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}{/tail*}?q={path}',
    aliases: [
      '{scheme}://{host}{/base*}{/tail*}?q={path}/feed',
      '{scheme}://{host}{/base*}{/tail*}?q={path}/rss.xml',
    ],
  },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const drupal = definePageUrls(pages)
