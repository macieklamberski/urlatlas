import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// An instance on any host is known only by its markup, which a feed URL does not carry, so the
// feeds are built under the instance root and never claimed. A single-user instance serves its
// one blog at the root, so its rows have no blog segment.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}{/base*}/{blog}/tag:{tag}/feed/' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag:{tag}/feed/' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/{blog}/feed/' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/feed/' },
  { key: 'reader', main: '{scheme}://{host}{/base*}/read/feed/' },
])

export const writefreely = defineFeedUrls('writefreely', feeds, {
  lenient: { trailingSlash: true },
})
