import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Qiita serves the user, tag and popular feeds at `/feed.atom` too. The literal rows read before
// `/{username}/feed`, so a user named popular-items or official-columns reads as the site feed.
const feeds = feedRows([
  { key: 'zine', main: 'https://qiita.com/official-columns/feed/', format: 'rss' },
  { key: 'zine', main: 'https://qiita.com/official-columns/feed/atom/', format: 'atom' },
  {
    key: 'popular',
    main: 'https://qiita.com/popular-items/feed',
    aliases: ['https://qiita.com/popular-items/feed.atom'],
  },
  {
    key: 'organization',
    main: 'https://qiita.com/organizations/{organization}/activities.atom',
  },
  {
    key: 'tag',
    main: 'https://qiita.com/tags/{tag}/feed',
    aliases: ['https://qiita.com/tags/{tag}/feed.atom'],
  },
  {
    key: 'posts',
    main: 'https://qiita.com/{username}/feed',
    aliases: ['https://qiita.com/{username}/feed.atom'],
  },
])

export const qiita = defineFeedUrls('qiita', feeds)
