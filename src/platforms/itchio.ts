import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['itch.io'] }

// The sections itch.io lists. Any other single-segment .xml is no section feed, as /sitemap.xml.
const sections = [
  'tools',
  'game-assets',
  'soundtracks',
  'physical-games',
  'books',
  'comics',
  'misc',
]

const isSection = (value: string): boolean => {
  return isAnyOf(value, sections)
}

// A URL takes the key of the first row it matches, so the /games/{sort}.xml, /games/{filters*}.xml
// and /{section}.xml rows come after the rows whose feeds they also match. A sort keeps the key of
// the listing it sorts, so a sorted tag or creator listing is that tag's or creator's feed, and a
// listing with any other filters is a games listing.
const feeds = defineFeedUrls(
  'itchio',
  [
    { key: 'devlog', main: '{scheme}://{host}/{game}/devlog.rss' },
    { key: 'creator', main: 'https://itch.io/games/{sort}/by-{creator}.xml' },
    { key: 'creator', main: 'https://itch.io/games/by-{creator}.xml' },
    { key: 'tag', main: 'https://itch.io/games/{sort}/tag-{tag}.xml' },
    { key: 'tag', main: 'https://itch.io/games/tag-{tag}.xml' },
    { key: 'platform', main: 'https://itch.io/games/platform-{platform}.xml' },
    { key: 'genre', main: 'https://itch.io/games/genre-{genre}.xml' },
    { key: 'made-with', main: 'https://itch.io/games/made-with-{engine}.xml' },
    { key: 'games', main: 'https://itch.io/games/{sort}.xml' },
    { key: 'games', main: 'https://itch.io/games/{filters*}.xml' },
    { key: 'games', main: 'https://itch.io/games.xml' },
    { key: 'devlogs', main: 'https://itch.io/devlogs.xml' },
    { key: 'featured', main: 'https://itch.io/feed/featured.xml' },
    { key: 'new', main: 'https://itch.io/feed/new.xml' },
    { key: 'sales', main: 'https://itch.io/feed/sales.xml' },
    { key: 'section', main: 'https://itch.io/{section}.xml' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { section: isSection },
  },
)

export const itchio = {
  hosts,
  feeds,
} satisfies Platform
