import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['sportsregions.fr'] }

// A club on its own domain is known only by its markers, so its feeds are built but not claimed.
const feeds = defineFeedUrls(
  'sportsregions',
  [
    { key: 'news', main: '{scheme}://{host}/rss/news' },
    { key: 'events', main: '{scheme}://{host}/rss/evenement' },
    {
      key: 'filtered-events',
      main: '{scheme}://{host}/rss/evenement?type_id={typeId}&groupe_id={groupId}',
    },
    {
      key: 'filtered-events',
      main: '{scheme}://{host}/rss/evenement?type_id={typeId}',
    },
    {
      key: 'filtered-events',
      main: '{scheme}://{host}/rss/evenement?groupe_id={groupId}',
    },
  ],
  { hosts },
)

export const sportsregions = {
  hosts,
  feeds,
} satisfies Platform
