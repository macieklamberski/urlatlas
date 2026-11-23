import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['sportsregions.fr'] }

// An event type id and a group id are digits.
const checks = { typeId: digitsRegex, groupId: digitsRegex }

// A club on its own domain is known only by its markers, so its feeds are built but not claimed.
const feeds = feedRows([
  { key: 'news', main: '{scheme}://{host}/rss/news' },
  { key: 'events', main: '{scheme}://{host}/rss/evenement' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?type_id={typeId}&groupe_id={groupId}',
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?type_id={typeId}',
  },
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?groupe_id={groupId}',
  },
])

const pages = pageRows([])

export const sportsregions = {
  hosts,
  feeds: defineFeedUrls('sportsregions', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
