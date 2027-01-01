import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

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
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/taxonomy/term/{termId}',
    aliases: ['{scheme}://{host}{/base*}/taxonomy/term/{termId}{/tail*}'],
  },
  // The folder in front of `/blog/` can be a section of the site, as `/about/blog/2019`, and never
  // reads as the base.
  {
    key: 'blog',
    main: '{scheme}://{host}/blog/{userId}',
    aliases: ['{scheme}://{host}/blog/{userId}/feed'],
    checks: { userId: digitsRegex },
  },
  // `?q=rss.xml` as fixed text would make this row refuse a page whose `q` is empty or repeated.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/?q={feed}'],
    checks: { feed: isSiteFeed },
  },
])

export const drupal = definePageUrls(pages, { lenient: { trailingSlash: true } })
