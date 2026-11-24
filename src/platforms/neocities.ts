import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['neocities.org', 'www.neocities.org'], tenants: ['neocities.org'] }

const feeds = feedRows([{ key: 'updates', main: 'https://neocities.org/site/{username}.rss' }])

// A site's profile sits on the apex, and the site itself on its own subdomain.
const pages = pageRows([
  { key: 'site', main: 'https://neocities.org/site/{username}{/tail*}' },
  { key: 'site', main: 'https://{username}.neocities.org{/tail*}' },
])

export const neocities = {
  hosts,
  feeds: defineFeedUrls('neocities', feeds),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
