import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/jugem.js'

// A custom domain is known only by its markers, so its feeds are built here but not claimed. An
// older template links the same feeds at /index.rdf and /atom.xml.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/?mode=rss',
    format: 'rdf',
    aliases: ['{scheme}://{host}/index.rdf'],
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/?mode=atom',
    format: 'atom',
    aliases: ['{scheme}://{host}/atom.xml'],
  },
  // The portal answers https with a redirect to http, which the theme feed names as its own URL.
  { key: 'theme', main: 'http://jugem.jp/theme/{category}/{theme}/rss', format: 'rdf' },
])

export const jugem = defineFeedUrls('jugem', feeds, { hosts, checks })
