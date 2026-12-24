import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

const siteFeed = 'rss.xml'

const isSiteFeed = (path: string): boolean => {
  return path === siteFeed
}

const isPagePath = (path: string): boolean => {
  return path !== siteFeed
}

// Without clean URLs, the query of the site names the path of a page, as `?q=node/12`. The feed of
// a page is `/feed` or `/rss.xml` behind that path, and the feed of the site is `rss.xml` alone.
const pages = urlRows([
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}{/tail*}?q={path}',
    aliases: [
      '{scheme}://{host}{/base*}{/tail*}?q={path}/feed',
      '{scheme}://{host}{/base*}{/tail*}?q={path}/rss.xml',
    ],
    checks: { path: isPagePath },
  },
  // `?q=rss.xml` as fixed text would make this row refuse a page whose `q` is empty or repeated.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/?q={feed}'],
    checks: { feed: isSiteFeed },
  },
])

export const drupal = definePageUrls(pages)
