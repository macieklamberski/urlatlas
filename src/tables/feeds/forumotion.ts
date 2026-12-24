import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/forumotion.js'

// A forum on its own domain is known only by its marker, so its feeds are built here but not
// claimed.
const feeds = feedRows([
  // Forumotion serves each feed at `/rss` too, which only claims.
  {
    key: 'forum',
    main: '{scheme}://{host}/feed/?f={forumId}',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss?f={forumId}'],
  },
  {
    key: 'forum',
    main: '{scheme}://{host}/feed/?f={forumId}&type=atom',
    format: 'atom',
    aliases: ['{scheme}://{host}/rss?f={forumId}&type=atom'],
  },
  {
    key: 'latest-topics',
    main: '{scheme}://{host}/feed/',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss'],
  },
  {
    key: 'latest-topics',
    main: '{scheme}://{host}/feed/?type=atom',
    format: 'atom',
    aliases: ['{scheme}://{host}/rss?type=atom'],
  },
])

// Forumotion's own site serves no board feed, so the feed table reads a board's host alone.
export const forumotion = defineFeedUrls('forumotion', feeds, {
  hosts: { tenant: hosts.tenant },
  lenient: { tenantWww: true, trailingSlash: true },
})
