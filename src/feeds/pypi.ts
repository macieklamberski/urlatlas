import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'releases', main: 'https://pypi.org/rss/project/{project}/releases.xml' },
  { key: 'new-packages', main: 'https://pypi.org/rss/packages.xml' },
  { key: 'updates', main: 'https://pypi.org/rss/updates.xml' },
])

export const pypi = defineFeedUrls('pypi', feeds)
