import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { hosts } from '../pages/toonpool.js'

// An artist's name reads in any letter case, but the feed's title repeats it as the URL writes it,
// so a name keeps its case. A name with a slash after it gives an empty feed.
const feeds = feedRows([
  {
    key: 'artist',
    main: '{scheme}://www.toonpool.com/feeds/artists/{artist}',
    aliases: ['{scheme}://{host}/feeds/artists/{artist}'],
  },
  {
    key: 'collection',
    main: '{scheme}://www.toonpool.com/feeds/collections/{collectionId}',
    aliases: ['{scheme}://{host}/feeds/collections/{collectionId}'],
  },
])

export const toonpool = defineFeedUrls('toonpool', feeds, {
  hosts,
  checks: { collectionId: digitsRegex },
  lenient: { trailingSlash: true },
})
