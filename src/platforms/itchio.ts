import { isAnyOf } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['itch.io'] }

// The sections itch.io lists. Any other single-segment .xml is no section feed, as /sitemap.xml.
const sections = [
  'tools',
  'game-assets',
  'soundtracks',
  'physical-games',
  'books',
  'comics',
  'game-mods',
  'misc',
] as const

// The orders itch.io sorts a listing by, each the first filter of a sorted listing's path.
const sorts = [
  'new-and-popular',
  'featured',
  'newest',
  'top-rated',
  'top-sellers',
  'on-sale',
  'free',
  'released',
  'in-development',
] as const

const isSection = (value: string): boolean => {
  return isAnyOf(value, sections)
}

const isSort = (value: string): boolean => {
  return isAnyOf(value, sorts)
}

const checks = { section: isSection, sort: isSort }

// A URL takes the key of the first row it matches, so the /games{/filters*}.xml, /games/{sort}.xml
// and /{section}.xml rows come after the rows whose feeds they also match. A sort keeps the key of
// the listing it sorts, so a sorted tag or creator listing is that tag's or creator's feed, and a
// listing with any other filters is a games listing.
const feeds = feedRows([
  { key: 'devlog', main: '{scheme}://{host}/{game}/devlog.rss' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'creator',
    main: 'https://itch.io/games/{sort}/by-{creator}.xml',
    checks: { sort: isSort },
  },
  { key: 'creator', main: 'https://itch.io/games/by-{creator}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'tag',
    main: 'https://itch.io/games/{sort}/tag-{tag}.xml',
    checks: { sort: isSort },
  },
  { key: 'tag', main: 'https://itch.io/games/tag-{tag}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  // A creator or tag listing under a first filter that is no sort is a games listing, as
  // /games/genre-puzzle/by-alice. These rows read the URLs the sort check refuses above.
  { key: 'games', main: 'https://itch.io/games/{filter}/by-{creator}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'games', main: 'https://itch.io/games/{filter}/tag-{tag}.xml' },
  { key: 'platform', main: 'https://itch.io/games/platform-{platform}.xml' },
  { key: 'genre', main: 'https://itch.io/games/genre-{genre}.xml' },
  { key: 'made-with', main: 'https://itch.io/games/made-with-{engine}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  // The filters row reads a sorted listing too, and the sort row under it only builds one. Above
  // it, the sort check would refuse a single filter that is no sort, as /games/last-7-days.xml.
  { key: 'games', main: 'https://itch.io/games{/filters*}.xml' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'games',
    main: 'https://itch.io/games/{sort}.xml',
    checks: { sort: isSort },
    isBuildOnly: true,
  },
  { key: 'games', main: 'https://itch.io/games.xml' },
  { key: 'devlogs', main: 'https://itch.io/devlogs.xml' },
  { key: 'featured', main: 'https://itch.io/feed/featured.xml' },
  { key: 'new', main: 'https://itch.io/feed/new.xml' },
  { key: 'sales', main: 'https://itch.io/feed/sales.xml' },
  { key: 'section', main: 'https://itch.io/{section}.xml' },
])

// A listing of two or more filters, as /games/tag-horror/tag-pixel-art, is one page.
const isCombinedListing = (value: string): boolean => {
  return value.includes('/')
}

// A creator's own host holds the creator's page and, under it, each game. The main host lists
// games by one filter, by a sort and a tag or a creator, or by any other filters. A feed URL names
// the filters its feed is built from.
const pages = urlRows([
  { key: 'tag', main: 'https://itch.io/games/{sort}/tag-{tag}.xml' },
  { key: 'tag', main: 'https://itch.io/games/{sort}/tag-{tag}' },
  { key: 'creator', main: 'https://itch.io/games/{sort}/by-{creator}.xml' },
  { key: 'creator', main: 'https://itch.io/games/{sort}/by-{creator}' },
  {
    key: 'listing',
    main: 'https://itch.io/games{/filters*}.xml',
    checks: { filters: isCombinedListing },
  },
  {
    key: 'listing',
    main: 'https://itch.io/games{/filters*}',
    checks: { filters: isCombinedListing },
  },
  { key: 'creator', main: 'https://itch.io/games/by-{creator}.xml' },
  { key: 'creator', main: 'https://itch.io/games/by-{creator}' },
  { key: 'tag', main: 'https://itch.io/games/tag-{tag}.xml' },
  { key: 'tag', main: 'https://itch.io/games/tag-{tag}' },
  { key: 'platform', main: 'https://itch.io/games/platform-{platform}.xml' },
  { key: 'platform', main: 'https://itch.io/games/platform-{platform}' },
  { key: 'genre', main: 'https://itch.io/games/genre-{genre}.xml' },
  { key: 'genre', main: 'https://itch.io/games/genre-{genre}' },
  { key: 'madeWith', main: 'https://itch.io/games/made-with-{engine}.xml' },
  { key: 'madeWith', main: 'https://itch.io/games/made-with-{engine}' },
  { key: 'games', main: 'https://itch.io/games/{sort}.xml' },
  { key: 'games', main: 'https://itch.io/games/{sort}' },
  { key: 'games', main: 'https://itch.io/games.xml' },
  { key: 'games', main: 'https://itch.io/games' },
  { key: 'devlogs', main: 'https://itch.io/devlogs.xml' },
  { key: 'devlogs', main: 'https://itch.io/devlogs' },
  { key: 'section', main: 'https://itch.io/{section}.xml' },
  { key: 'section', main: 'https://itch.io/{section}{/tail*}' },
  { key: 'home', main: 'https://itch.io{/tail*}' },
  { key: 'game', main: '{scheme}://{creator}.{domain}/{game}{/tail*}' },
  { key: 'creator', main: '{scheme}://{creator}.{domain}' },
])

export const itchio = definePlatform({
  hosts,
  feeds: defineFeedUrls('itchio', feeds, { hosts, checks: { section: isSection } }),
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { trailingSlash: true, textCase: true },
  }),
  values: { section: sections, sort: sorts },
})
