import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['web.sportadmin.se'] }

// A section id is digits.
const checks = { sectionId: digitsRegex }

const feeds = [
  { key: 'team', main: '{scheme}://{host}/rss/?SID={sectionId}' },
  { key: 'news', main: '{scheme}://{host}/rss/' },
] as const

const pages = [] as const

export const sportadmin = {
  hosts,
  feeds: defineFeedUrls('sportadmin', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
