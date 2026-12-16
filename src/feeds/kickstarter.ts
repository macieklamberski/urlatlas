import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'updates',
    main: 'https://www.kickstarter.com/projects/{creator}/{project}/posts.atom',
  },
  { key: 'projects', main: 'https://www.kickstarter.com/projects/feed.atom' },
  // A curated page of projects, such as `/pages/tees`.
  { key: 'page', main: 'https://www.kickstarter.com/pages/{name}.atom' },
])

export const kickstarter = defineFeedUrls('kickstarter', feeds)
