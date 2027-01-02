import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/newsblur.js'

// The id picks the feed, and a wrong name redirects to the right one. A user's page links the feed
// on its own subdomain, which also serves it at `/feed` with no id.
const feeds = feedRows([
  {
    key: 'shared-stories',
    main: '{scheme}://www.newsblur.com/social/rss/{userId}/{username}',
    aliases: ['{scheme}://{subdomain}.newsblur.com/social/rss/{userId}/{username}'],
  },
  { key: 'shared-stories', main: '{scheme}://{username}.newsblur.com/feed' },
])

export const newsblur = defineFeedUrls('newsblur', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
