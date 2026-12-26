import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://promodj.com/{username}/podcast.xml',
    aliases: ['{scheme}://promodj.com/{username}/podcast_alt.xml'],
  },
  { key: 'content', main: '{scheme}://promodj.com/{username}/rss.xml' },
  { key: 'blog', main: '{scheme}://promodj.com/{username}/blog.xml' },
  { key: 'favorites', main: '{scheme}://promodj.com/{username}/bookmarks.xml' },
  { key: 'events', main: '{scheme}://promodj.com/{username}/avisha.xml' },
  { key: 'group', main: '{scheme}://promodj.com/{username}/groups/{groupId}/{slug}/rss.xml' },
])

export const promodj = defineFeedUrls('promodj', feeds)
