import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['neocities.org', 'www.neocities.org'], tenants: ['neocities.org'] }

const feeds = feedRows([{ key: 'updates', main: 'https://neocities.org/site/{username}.rss' }])

// A site's profile sits on the apex, and the site itself on its own subdomain.
const pages = pageRows([{ key: 'site', main: 'https://neocities.org/site/{username}/{*}' }])

export const neocities = {
  hosts,
  feeds: defineFeedUrls('neocities', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
