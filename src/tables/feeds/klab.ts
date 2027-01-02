import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/klab.js'

// The site answers on http alone.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'http://klab.lv/users/{username}/data/rss',
    format: 'rss',
    aliases: ['http://klab.lv/~{username}/data/rss'],
  },
  {
    key: 'posts',
    main: 'http://klab.lv/users/{username}/data/atom',
    format: 'atom',
    aliases: ['http://klab.lv/~{username}/data/atom'],
  },
  {
    key: 'community-posts',
    main: 'http://klab.lv/community/{community}/data/rss',
    format: 'rss',
  },
  {
    key: 'community-posts',
    main: 'http://klab.lv/community/{community}/data/atom',
    format: 'atom',
  },
  { key: 'latest', main: 'http://klab.lv/stats/latest-rss.bml', format: 'rdf' },
])

export const klab = defineFeedUrls('klab', feeds, {
  hosts,
  lenient: { valueCase: ['username', 'community'], trailingSlash: true },
})
