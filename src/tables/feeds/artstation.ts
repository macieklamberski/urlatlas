import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/artstation.js'

// `/artwork.rss` reads before `/{username}.rss`, so the site feed never reads as a user's.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'artwork', main: '{scheme}://www.artstation.com/artwork.rss?sorting={sorting}' },
  { key: 'artwork', main: '{scheme}://www.artstation.com/artwork.rss' },
  { key: 'portfolio', main: '{scheme}://www.artstation.com/{username}.rss' },
])

export const artstation = defineFeedUrls('artstation', feeds, { checks })
