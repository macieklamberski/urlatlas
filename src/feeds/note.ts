import { checks } from '../pages/note.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// note.mu, the old domain, redirects every feed to the same path on note.com.
const feeds = feedRows([
  { key: 'featured', main: 'https://note.com/rss', aliases: ['https://note.mu/rss'] },
  {
    key: 'hashtag',
    main: 'https://note.com/hashtag/{tag}/rss',
    aliases: ['https://note.mu/hashtag/{tag}/rss'],
  },
  {
    key: 'magazine',
    main: 'https://note.com/{username}/m/{magazine}/rss',
    aliases: ['https://note.mu/{username}/m/{magazine}/rss'],
  },
  {
    key: 'blog',
    main: 'https://note.com/{username}/rss',
    aliases: ['https://note.mu/{username}/rss'],
  },
])

export const note = defineFeedUrls('note', feeds, { checks })
