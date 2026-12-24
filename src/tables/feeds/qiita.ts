import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Qiita serves the user, tag and popular feeds at `/feed.atom` too. The literal rows read before
// `/{username}/feed`, so a user named popular-items or official-columns reads as the site feed.
const feeds = feedRows([
  { key: 'zine', main: '{scheme}://qiita.com/official-columns/feed/', format: 'rss' },
  { key: 'zine', main: '{scheme}://qiita.com/official-columns/feed/atom/', format: 'atom' },
  {
    key: 'popular',
    main: '{scheme}://qiita.com/popular-items/feed',
    aliases: ['{scheme}://qiita.com/popular-items/feed.atom'],
  },
  {
    key: 'organization',
    main: '{scheme}://qiita.com/organizations/{organization}/activities.atom',
  },
  {
    key: 'tag',
    main: '{scheme}://qiita.com/tags/{tag}/feed',
    aliases: ['{scheme}://qiita.com/tags/{tag}/feed.atom'],
  },
  {
    key: 'posts',
    main: '{scheme}://qiita.com/{username}/feed',
    aliases: ['{scheme}://qiita.com/{username}/feed.atom'],
  },
])

export const qiita = defineFeedUrls('qiita', feeds)
