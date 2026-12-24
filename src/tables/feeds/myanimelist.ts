import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'news', main: '{scheme}://myanimelist.net/rss/news.xml' },
  { key: 'featured', main: '{scheme}://myanimelist.net/rss/featured.xml' },
  { key: 'anime', main: '{scheme}://myanimelist.net/rss.php?type=rw&u={username}' },
  { key: 'manga', main: '{scheme}://myanimelist.net/rss.php?type=rm&u={username}' },
  {
    key: 'recently-watched',
    main: '{scheme}://myanimelist.net/rss.php?type=rwe&u={username}',
  },
  {
    key: 'recently-read',
    main: '{scheme}://myanimelist.net/rss.php?type=rrm&u={username}',
  },
  { key: 'blog', main: '{scheme}://myanimelist.net/rss.php?type=blog&u={username}' },
])

export const myanimelist = defineFeedUrls('myanimelist', feeds)
