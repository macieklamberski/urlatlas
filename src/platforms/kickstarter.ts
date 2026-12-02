import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['kickstarter.com', 'www.kickstarter.com'] }

const feeds = feedRows([
  {
    key: 'updates',
    main: 'https://www.kickstarter.com/projects/{creator}/{project}/posts.atom',
  },
  { key: 'projects', main: 'https://www.kickstarter.com/projects/feed.atom' },
  // A curated page of projects, such as `/pages/tees`.
  { key: 'page', main: 'https://www.kickstarter.com/pages/{name}.atom' },
])

const pages = pageRows([
  { key: 'project', main: 'https://www.kickstarter.com/projects/{creator}/{project}{/tail*}' },
  { key: 'page', main: 'https://www.kickstarter.com/pages/{name}{/tail*}' },
  { key: 'home', main: 'https://www.kickstarter.com{/tail*}' },
])

export const kickstarter = definePlatform({
  hosts,
  feeds: defineFeedUrls('kickstarter', feeds),
  pages: definePageUrls(pages, { lenient: { fixedCase: true } }),
})
