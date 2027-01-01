import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The server reads a member's name in any letter case.
const feeds = feedRows([
  { key: 'latest-photos', main: '{scheme}://365project.org/browse/latest/feed' },
  { key: 'photos', main: '{scheme}://365project.org/{username}/feed' },
])

export const project365 = defineFeedUrls('project-365', feeds, {
  lenient: { trailingSlash: true, valueCase: ['username'] },
  isQueryKept: false,
})
