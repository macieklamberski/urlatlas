import { hosts } from '../pages/seesaa.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The certificate the blogs share leaves out stablo.jp, so its blogs serve feeds over http.
const stabloHostRegex = /^[^.]+\.stablo\.jp$/i

const feeds = feedRows([
  {
    key: 'posts',
    main: 'http://{host}/index20.rdf',
    format: 'rss',
    checks: { host: stabloHostRegex },
  },
  { key: 'posts', main: '{scheme}://{host}/index20.rdf', format: 'rss' },
  {
    key: 'posts',
    main: 'http://{host}/index.rdf',
    format: 'rdf',
    checks: { host: stabloHostRegex },
  },
  { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
  // The podcast feed, RSS 2.0 despite its `.rdf` name. A blog that never set one up mostly
  // answers 404, which discovery drops.
  {
    key: 'podcast',
    main: 'http://{host}/index_custom.rdf',
    format: 'rss',
    checks: { host: stabloHostRegex },
  },
  { key: 'podcast', main: '{scheme}://{host}/index_custom.rdf', format: 'rss' },
])

export const seesaa = defineFeedUrls('seesaa', feeds, { hosts })
