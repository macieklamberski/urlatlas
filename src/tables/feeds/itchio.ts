import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts, isSection, isSort } from '../pages/itchio.js'

// A URL takes the key of the first row it matches, so the /games{/filters*}.xml, /games/{sort}.xml
// and /{section}.xml rows come after the rows whose feeds they also match. A sort keeps the key of
// the listing it sorts, so a sorted tag or creator listing is that tag's or creator's feed, and a
// listing with any other filters is a games listing.
const feeds = feedRows([
  { key: 'devlog', main: '{scheme}://{host}/{game}/devlog.rss' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'creator',
    main: '{scheme}://itch.io/games/{sort}/by-{creator}.xml',
    checks: { sort: isSort },
  },
  { key: 'creator', main: '{scheme}://itch.io/games/by-{creator}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'tag',
    main: '{scheme}://itch.io/games/{sort}/tag-{tag}.xml',
    checks: { sort: isSort },
  },
  { key: 'tag', main: '{scheme}://itch.io/games/tag-{tag}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  // A creator or tag listing under a first filter that is no sort is a games listing, as
  // /games/genre-puzzle/by-alice. These rows read the URLs the sort check refuses above.
  { key: 'games', main: '{scheme}://itch.io/games/{filter}/by-{creator}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'games', main: '{scheme}://itch.io/games/{filter}/tag-{tag}.xml' },
  { key: 'platform', main: '{scheme}://itch.io/games/platform-{platform}.xml' },
  { key: 'genre', main: '{scheme}://itch.io/games/genre-{genre}.xml' },
  { key: 'made-with', main: '{scheme}://itch.io/games/made-with-{engine}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  // The filters row reads a sorted listing too, and the sort row under it only builds one. Above
  // it, the sort check would refuse a single filter that is no sort, as /games/last-7-days.xml.
  { key: 'games', main: '{scheme}://itch.io/games{/filters*}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'games',
    main: '{scheme}://itch.io/games/{sort}.xml',
    checks: { sort: isSort },
    isBuildOnly: true,
  },
  { key: 'games', main: '{scheme}://itch.io/games.xml' },
  { key: 'devlogs', main: '{scheme}://itch.io/devlogs.xml' },
  { key: 'featured', main: '{scheme}://itch.io/feed/featured.xml' },
  { key: 'new', main: '{scheme}://itch.io/feed/new.xml' },
  { key: 'sales', main: '{scheme}://itch.io/feed/sales.xml' },
  { key: 'section', main: '{scheme}://itch.io/{section}.xml' },
])

export const itchio = defineFeedUrls('itchio', feeds, { hosts, checks: { section: isSection } })
