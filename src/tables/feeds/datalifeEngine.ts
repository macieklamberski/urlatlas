import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { isCategoryPath } from '../pages/datalifeEngine.js'

const feedChecks = { category: isCategoryPath }

// A site runs on its own domain and is known only by its markup, so its feeds are built here but
// not claimed. Older versions serve each feed from `/engine/rss.php` too, and newer ones from
// `/index.php?mod=rss`. A site on windows-1251 writes a name in the escapes of that charset.
const feeds = feedRows([
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/user/{user}/rss.xml',
    aliases: [
      '{scheme}://{host}{/base*}/engine/rss.php?subaction=allnews&user={user}',
      '{scheme}://{host}{/base*}/index.php?mod=rss&subaction=allnews&user={user}',
    ],
  },
  // The query holds the whole path of a category as one value, which the list in the path row
  // cannot take.
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/engine/rss.php?do=cat&category={categoryPath}',
    aliases: ['{scheme}://{host}{/base*}/index.php?mod=rss&do=cat&category={categoryPath}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/rss.xml',
    aliases: [
      '{scheme}://{host}{/base*}/engine/rss.php',
      '{scheme}://{host}{/base*}/index.php?mod=rss',
    ],
  },
  { key: 'category', main: '{scheme}://{host}{/base*}{/category*}/rss.xml' },
])

export const datalifeEngine = defineFeedUrls('datalife-engine', feeds, { checks: feedChecks })
