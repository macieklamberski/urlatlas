import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Qiita serves the user, tag and popular feeds at `/feed.atom` too. The popular row reads before
// `/{username}/feed`, so a user named popular-items reads as the popular feed.
const feeds = feedRows([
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
