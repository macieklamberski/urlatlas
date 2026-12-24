import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/gcsWeb.js'

// A site on its own domain is known only by its markup, so its feeds are built but not claimed. An
// `items` count stays under the feed it sizes, its row above the feed's own, so a URL with `items`
// reads by it. The server ignores a news category and an SEC filing group, 3 sites of 3, and serves
// the whole feed.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'news-releases',
    main: '{scheme}://{host}/rss/news-releases.xml?items={items}',
    aliases: ['{scheme}://{host}/rss/news-releases.xml?category={category}&items={items}'],
  },
  {
    key: 'news-releases',
    main: '{scheme}://{host}/rss/news-releases.xml',
    aliases: ['{scheme}://{host}/rss/news-releases.xml?category={category}'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'sec-filings',
    main: '{scheme}://{host}/rss/sec-filings.xml?items={items}',
    aliases: ['{scheme}://{host}/rss/sec-filings.xml?sub_group={group}&items={items}'],
  },
  {
    key: 'sec-filings',
    main: '{scheme}://{host}/rss/sec-filings.xml',
    aliases: ['{scheme}://{host}/rss/sec-filings.xml?sub_group={group}'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'events', main: '{scheme}://{host}/rss/events.xml?items={items}' },
  { key: 'events', main: '{scheme}://{host}/rss/events.xml' },
])

export const gcsWeb = defineFeedUrls('gcs-web', feeds, { hosts })
