import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  {
    key: 'updates',
    main: '{scheme}://www.kickstarter.com/projects/{creator}/{project}/posts.atom',
  },
  { key: 'projects', main: '{scheme}://www.kickstarter.com/projects/feed.atom' },
  // A curated page of projects, such as `/pages/tees`.
  { key: 'page', main: '{scheme}://www.kickstarter.com/pages/{name}.atom' },
])

export const kickstarter = defineFeedUrls('kickstarter', feeds)
