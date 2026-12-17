import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'releases', main: 'https://static.crates.io/rss/crates/{crate}.xml' },
  { key: 'new-crates', main: 'https://static.crates.io/rss/crates.xml' },
  { key: 'updates', main: 'https://static.crates.io/rss/updates.xml' },
])

export const cratesIo = defineFeedUrls('crates-io', feeds)
