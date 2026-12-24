import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/seesaa.js'

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/index20.rdf', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
  // The podcast feed, RSS 2.0 despite its `.rdf` name. A blog that never set one up mostly
  // answers 404, which discovery drops.
  { key: 'podcast', main: '{scheme}://{host}/index_custom.rdf', format: 'rss' },
])

export const seesaa = defineFeedUrls('seesaa', feeds, { hosts })
