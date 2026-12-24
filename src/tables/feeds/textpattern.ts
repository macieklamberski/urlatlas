import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site on any host is known only by its generator tag, which a feed URL does not carry, so the
// feeds are built in the site's folder and never claimed.
const feeds = feedRows([
  { key: 'section', main: '{scheme}://{host}{/base*}/rss?section={section}', format: 'rss' },
  { key: 'section', main: '{scheme}://{host}{/base*}/atom?section={section}', format: 'atom' },
  { key: 'category', main: '{scheme}://{host}{/base*}/rss?category={category}', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}{/base*}/atom?category={category}', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/atom', format: 'atom' },
])

export const textpattern = defineFeedUrls('textpattern', feeds, {
  lenient: { trailingSlash: true },
})
