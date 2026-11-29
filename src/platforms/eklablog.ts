import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['eklablog.com'] }

// The apex, `www` and a nested host such as connect.eklablog.com run Eklablog itself.
const pageHosts = { exact: [/^(?:[a-z0-9-]+\.)*eklablog\.com$/], tenant: hosts.tenant }

// A blog off the domains is known only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rss' },
  { key: 'comments', main: '{scheme}://{host}/rss/comments' },
])

const pages = pageRows([
  // Every blog page loads its login ping script from connect.eklablog.com, on a custom domain too.
  { key: 'connect', main: '{scheme}://connect.eklablog.com{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const eklablog = {
  hosts,
  feeds: defineFeedUrls('eklablog', feeds, { hosts, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts: pageHosts }),
} satisfies Platform
