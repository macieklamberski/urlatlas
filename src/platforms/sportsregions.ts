import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['sportsregions.fr'] }

// A club on its own domain is known only by its markers, so its feeds are built but not claimed.
const feeds = defineFeedUrls(
  'sportsregions',
  [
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
  ],
  // An event type id and a group id are digits.
  { hosts, checks: { typeId: digitsRegex, groupId: digitsRegex } },
)

export const sportsregions = {
  hosts,
  feeds,
} satisfies Platform
