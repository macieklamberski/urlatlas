import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A feed has the name of its author in lowercase, and answers 410 in the case of the author's page.
const feeds = feedRows([
  { key: 'author', main: '{scheme}://www.poesieracconti.it/rss/{author}.xml' },
])

export const poesieRacconti = defineFeedUrls('poesieracconti', feeds, {
  lenient: { valueCase: ['author'] },
  isQueryKept: false,
})
