import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The site answers 404 to some designers' feeds in capital letters, and redirects their pages to
// the lowercase name.
const feeds = feedRows([
  { key: 'designer', main: '{scheme}://www.fontspace.com/{designer}/~rss' },
  { key: 'latest', main: '{scheme}://www.fontspace.com/rss' },
])

export const fontspace = defineFeedUrls('fontspace', feeds, {
  lenient: { trailingSlash: true, valueCase: ['designer'] },
})
