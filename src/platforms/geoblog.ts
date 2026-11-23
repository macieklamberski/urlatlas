import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['geoblog.pl'] }

// A trip id is digits.
const checks = { tripId: digitsRegex }

const feeds = [{ key: 'trip', main: '{scheme}://{host}/podroz/rss/{tripId}.xml' }] as const

// A trip page and an entry page each carry their id behind the route, under any slug.
const pages = [
  { key: 'trip', main: '{scheme}://{host}/podroz/{tripId}/{*}' },
  { key: 'entry', main: '{scheme}://{host}/wpis/{entryId}/{*}', checks: { entryId: digitsRegex } },
] as const

export const geoblog = {
  hosts,
  feeds: defineFeedUrls('geoblog', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
