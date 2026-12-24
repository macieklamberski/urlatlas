import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/exblog.js'

const feeds = feedRows([
  { key: 'category', main: '{scheme}://{host}/i{category}/index.xml', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}/i{category}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/index.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
])

export const exblog = defineFeedUrls('exblog', feeds, { hosts, checks })
