import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['web.sportadmin.se'] }

// A section id is digits.
const checks = { sectionId: digitsRegex }

const feeds = feedRows([
  { key: 'team', main: '{scheme}://{host}/rss/?SID={sectionId}' },
  { key: 'news', main: '{scheme}://{host}/rss/' },
])

const pages = pageRows([])

export const sportadmin = {
  hosts,
  feeds: defineFeedUrls('sportadmin', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
