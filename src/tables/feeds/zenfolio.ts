import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/zenfolio.js'

// A custom domain is known only by its markers, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'recent', main: '{scheme}://{host}/recent.rss', format: 'rss' },
  { key: 'recent', main: '{scheme}://{host}/recent.atom', format: 'atom' },
  { key: 'featured', main: '{scheme}://{host}/featured.rss', format: 'rss' },
  { key: 'featured', main: '{scheme}://{host}/featured.atom', format: 'atom' },
  { key: 'blog', main: '{scheme}://{host}/blog.rss', format: 'rss' },
  { key: 'blog', main: '{scheme}://{host}/blog.atom', format: 'atom' },
])

export const zenfolio = defineFeedUrls('zenfolio', feeds, { hosts })
