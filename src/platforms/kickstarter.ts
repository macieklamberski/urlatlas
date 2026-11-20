import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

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
  { key: 'project', main: 'https://www.kickstarter.com/projects/{creator}/{project}/{*}' },
  { key: 'page', main: 'https://www.kickstarter.com/pages/{name}/{*}' },
  { key: 'home', main: 'https://www.kickstarter.com/{*}' },
])

export const kickstarter = {
  hosts,
  feeds: defineFeedUrls('kickstarter', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
