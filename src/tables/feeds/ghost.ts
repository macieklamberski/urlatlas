import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/ghost.js'

// Ghost redirects `/feed/` behind a route to `/rss/` behind the same route.
const feeds = feedRows([
  {
    key: 'tag',
    main: '{scheme}://{host}/tag/{tag}/rss/',
    aliases: ['{scheme}://{host}/tag/{tag}/feed/'],
  },
  {
    key: 'author',
    main: '{scheme}://{host}/author/{author}/rss/',
    aliases: ['{scheme}://{host}/author/{author}/feed/'],
  },
  { key: 'blog', main: '{scheme}://{host}/rss/', aliases: ['{scheme}://{host}/feed/'] },
  // A collection a site's routes define, as `/archive/`, which a page path cannot tell apart from
  // a post, so `resolve` never builds it.
  {
    key: 'collection',
    main: '{scheme}://{host}/{collection}/rss/',
    aliases: ['{scheme}://{host}/{collection}/feed/'],
  },
])

export const ghost = defineFeedUrls('ghost', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
