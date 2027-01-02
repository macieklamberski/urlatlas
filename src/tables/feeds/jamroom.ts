import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site runs on any domain and is known only by its markup, so its feeds are built and claimed on
// no host. A site without one of the modules answers that feed with an error page.
const feeds = feedRows([
  { key: 'profile-blog', main: '{scheme}://{host}/feed/blog/{profile}' },
  { key: 'profile-timeline', main: '{scheme}://{host}/feed/timeline/{profile}' },
  { key: 'profile-forum', main: '{scheme}://{host}/feed/forum/{profile}' },
  { key: 'blog', main: '{scheme}://{host}/feed/blog' },
  { key: 'timeline', main: '{scheme}://{host}/feed/timeline' },
  { key: 'forum', main: '{scheme}://{host}/feed/forum' },
])

export const jamroom = defineFeedUrls('jamroom', feeds, { lenient: { trailingSlash: true } })
