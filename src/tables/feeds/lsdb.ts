import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/lsdb.js'

// lsdb.nl is the Dutch site, which serves the same livesets under a translated title.
const feeds = feedRows([
  {
    key: 'event',
    main: '{scheme}://lsdb.eu/events/view/{eventId}.rss',
    aliases: ['{scheme}://{host}/events/view/{eventId}.rss'],
  },
  {
    key: 'artist',
    main: '{scheme}://lsdb.eu/artists/view/{artistId}.rss',
    aliases: ['{scheme}://{host}/artists/view/{artistId}.rss'],
  },
  {
    key: 'livesets',
    main: '{scheme}://lsdb.eu/livesets.rss',
    aliases: ['{scheme}://{host}/livesets.rss'],
  },
])

export const lsdb = defineFeedUrls('lsdb', feeds, { hosts })
