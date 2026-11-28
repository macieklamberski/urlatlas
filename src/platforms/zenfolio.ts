import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['zenfolio.com'] }

// The apex and a nested host such as cdn.zenfolio.com run Zenfolio itself.
const pageHosts = { exact: [/^(?:[a-z0-9-]+\.)*zenfolio\.com$/], tenant: hosts.tenant }

// A custom domain is known only by its markers, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'recent', main: '{scheme}://{host}/recent.rss', format: 'rss' },
  { key: 'recent', main: '{scheme}://{host}/recent.atom', format: 'atom' },
  { key: 'featured', main: '{scheme}://{host}/featured.rss', format: 'rss' },
  { key: 'featured', main: '{scheme}://{host}/featured.atom', format: 'atom' },
  { key: 'blog', main: '{scheme}://{host}/blog.rss', format: 'rss' },
  { key: 'blog', main: '{scheme}://{host}/blog.atom', format: 'atom' },
])

const pages = pageRows([
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const zenfolio = {
  hosts,
  feeds: defineFeedUrls('zenfolio', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts: pageHosts }),
} satisfies Platform
