import { hosts } from '../pages/hautetfort.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Blog hosts serve no certificate for their own name, so the feeds stay on http.
const feeds = feedRows([
  { key: 'category', main: '{scheme}://{host}/{category}/index.rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/index.rss', format: 'rss' },
])

export const hautetfort = defineFeedUrls('hautetfort', feeds, {
  hosts,
  defaults: { scheme: 'http' },
})
