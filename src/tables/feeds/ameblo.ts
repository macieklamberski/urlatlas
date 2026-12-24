import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/ameblo.js'

const feedHosts = { exact: [...hosts.exact, 'rssblog.ameba.jp'] }

// A blog page links its feed on rssblog.ameba.jp, and ameblo.jp serves the same feeds under the
// same paths.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://rssblog.ameba.jp/{username}/rss20.xml',
    format: 'rss',
    aliases: ['{scheme}://{host}/{username}/rss20.xml'],
  },
  {
    key: 'posts',
    main: '{scheme}://rssblog.ameba.jp/{username}/atom.xml',
    format: 'atom',
    aliases: ['{scheme}://{host}/{username}/atom.xml'],
  },
  {
    key: 'posts',
    main: '{scheme}://rssblog.ameba.jp/{username}/rss.html',
    format: 'rdf',
    aliases: ['{scheme}://{host}/{username}/rss.html'],
  },
])

export const ameblo = defineFeedUrls('ameblo', feeds, { hosts: feedHosts })
