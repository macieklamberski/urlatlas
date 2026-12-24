import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/note.js'

// note.mu, the old domain, redirects every feed to the same path on note.com.
const feeds = feedRows([
  { key: 'featured', main: '{scheme}://note.com/rss', aliases: ['{scheme}://note.mu/rss'] },
  {
    key: 'hashtag',
    main: '{scheme}://note.com/hashtag/{tag}/rss',
    aliases: ['{scheme}://note.mu/hashtag/{tag}/rss'],
  },
  {
    key: 'magazine',
    main: '{scheme}://note.com/{username}/m/{magazine}/rss',
    aliases: ['{scheme}://note.mu/{username}/m/{magazine}/rss'],
  },
  {
    key: 'blog',
    main: '{scheme}://note.com/{username}/rss',
    aliases: ['{scheme}://note.mu/{username}/rss'],
  },
])

export const note = defineFeedUrls('note', feeds, { checks })
