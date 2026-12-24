import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/shinobi.js'

// A blog serves one feed under every path below: RSS 2.0 at /RSS/, /RSS/200/ and /OPML, RSS 0.91 at
// /RSS/091/, RSS 1.0 at /RSS/100/ and Atom at /ATOM/. The server ignores what follows a feed path,
// so /RSS/200/RSS is the RSS 2.0 feed too.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/RSS/',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/RSS/200/',
      '{scheme}://{host}/RSS/RSS/',
      '{scheme}://{host}/RSS/200/RSS/',
      '{scheme}://{host}/OPML',
      '{scheme}://{host}/RSS/091/',
      '{scheme}://{host}/RSS/091/index.rdf',
    ],
  },
  // The feed names `/atom` as itself.
  { key: 'posts', main: '{scheme}://{host}/atom', format: 'atom' },
  {
    key: 'posts',
    main: '{scheme}://{host}/RSS/100/',
    format: 'rdf',
    aliases: ['{scheme}://{host}/RSS/100/RSS/'],
  },
])

export const shinobi = defineFeedUrls('shinobi', feeds, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
