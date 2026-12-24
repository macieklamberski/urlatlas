import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// An instance of any domain is known only by its marker, so its feeds are built here but not
// claimed. Installs older than 0.12 answer 404 on `/feed/*` and serve `/?do=rss` instead, and
// later installs redirect `/?do=rss` to the same feed.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/feed/rss',
    format: 'rss',
    aliases: ['{scheme}://{host}{/base*}/?do=rss'],
  },
  { key: 'posts', main: '{scheme}://{host}{/base*}/feed/atom', format: 'atom' },
])

export const shaarli = defineFeedUrls('shaarli', feeds, { lenient: { trailingSlash: true } })
