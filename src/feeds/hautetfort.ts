import { hosts } from '../pages/hautetfort.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Blog hosts serve no certificate for their own name, so the feeds stay on http.
const feeds = feedRows([
  { key: 'category', main: 'http://{host}/{category}/index.rss' },
  { key: 'posts', main: 'http://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: 'http://{host}/index.rss', format: 'rss' },
])

export const hautetfort = defineFeedUrls('hautetfort', feeds, {
  hosts,
})
