import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { hosts } from '../pages/meneame.js'

// A query such as `?status=queued` picks other posts, so a main URL keeps it. The comments of one
// story link to the community or to the front page, as their address does.
const feeds = feedRows([
  {
    key: 'story-comments',
    main: '{scheme}://www.meneame.net/m/{community}/comments_rss?id={storyId}',
  },
  { key: 'story-comments', main: '{scheme}://www.meneame.net/comments_rss?id={storyId}' },
  { key: 'community', main: '{scheme}://www.meneame.net/m/{community}/rss' },
  { key: 'community-comments', main: '{scheme}://www.meneame.net/m/{community}/comments_rss' },
  { key: 'posts', main: '{scheme}://www.meneame.net/rss' },
  { key: 'comments', main: '{scheme}://www.meneame.net/comments_rss' },
])

export const meneame = defineFeedUrls('meneame', feeds, {
  hosts,
  checks: { storyId: digitsRegex },
  lenient: { trailingSlash: true },
})
