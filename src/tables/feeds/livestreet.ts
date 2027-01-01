import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A community runs on its own domain, so its feeds are built here but not claimed. `posts` holds
// what the front page shows, and `new-posts` every new topic.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss/index/',
    aliases: ['{scheme}://{host}/rss/'],
  },
  { key: 'new-posts', main: '{scheme}://{host}/rss/new/' },
  { key: 'comments', main: '{scheme}://{host}/rss/allcomments/' },
  {
    key: 'topic-comments',
    main: '{scheme}://{host}/rss/comments/{topicId}/',
    checks: { topicId: digitsRegex },
  },
  { key: 'blog', main: '{scheme}://{host}/rss/blog/{blog}/' },
  { key: 'tag', main: '{scheme}://{host}/rss/tag/{tag}/' },
  { key: 'personal-blogs', main: '{scheme}://{host}/rss/personal_blog/' },
  { key: 'user', main: '{scheme}://{host}/rss/personal_blog/{username}/' },
])

export const livestreet = defineFeedUrls('livestreet', feeds, {
  lenient: { trailingSlash: true },
})
