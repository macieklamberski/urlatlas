import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/academicTorrents.js'

const feeds = feedRows([
  { key: 'collection', main: '{scheme}://academictorrents.com/collection/{collection}.xml' },
  { key: 'torrents', main: '{scheme}://academictorrents.com/rss.xml' },
  // Every torrent of the site, where `rss.xml` holds the newest 30.
  { key: 'all-torrents', main: '{scheme}://academictorrents.com/database.xml' },
])

export const academicTorrents = defineFeedUrls('academic-torrents', feeds, {
  hosts,
  lenient: { valueCase: ['collection'] },
})
