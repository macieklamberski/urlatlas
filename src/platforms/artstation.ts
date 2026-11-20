import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['artstation.com', 'www.artstation.com'], tenants: ['artstation.com'] }

// `/artwork.rss` reads before `/{username}.rss`, so the site feed never reads as a user's.
const feeds = defineFeedUrls('artstation', [
  { key: 'artwork', main: 'https://www.artstation.com/artwork.rss?sorting={sorting}' },
  { key: 'artwork', main: 'https://www.artstation.com/artwork.rss' },
  { key: 'portfolio', main: 'https://www.artstation.com/{username}.rss' },
])

export const artstation = {
  hosts,
  feeds,
} satisfies Platform
