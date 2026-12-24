import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'releases', main: '{scheme}://static.crates.io/rss/crates/{crate}.xml' },
  { key: 'new-crates', main: '{scheme}://static.crates.io/rss/crates.xml' },
  { key: 'updates', main: '{scheme}://static.crates.io/rss/updates.xml' },
])

export const cratesIo = defineFeedUrls('crates-io', feeds)
