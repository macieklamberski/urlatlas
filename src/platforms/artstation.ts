import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['artstation.com', 'www.artstation.com'], tenants: ['artstation.com'] }

// `/artwork.rss` reads before `/{username}.rss`, so the site feed never reads as a user's.
const feeds = defineFeedUrls(
  'artstation',
  [
    // Removal candidate: a feed of one setting the reader picks.
    { key: 'artwork', main: 'https://www.artstation.com/artwork.rss?sorting={sorting}' },
    { key: 'artwork', main: 'https://www.artstation.com/artwork.rss' },
    { key: 'portfolio', main: 'https://www.artstation.com/{username}.rss' },
  ],
  // A username carries no dot, so a dotted segment such as robots.txt is a file of the site.
  { checks: { username: dotlessRegex } },
)

export const artstation = {
  hosts,
  feeds,
} satisfies Platform
