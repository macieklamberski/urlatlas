import { isAnyOf } from 'trousse'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['itch.io'] }

// The sections itch.io lists. Any other single-segment .xml is no section feed, as /sitemap.xml.
export const sections = [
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
export const sorts = [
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

export const isSection = (value: string): boolean => {
  return isAnyOf(value, sections)
}

export const isSort = (value: string): boolean => {
  return isAnyOf(value, sorts)
}

const checks = { section: isSection, sort: isSort }

// A listing of two or more filters, as /games/tag-horror/tag-pixel-art, is one page.
const isCombinedListing = (value: string): boolean => {
  return value.includes('/')
}

// A creator's own host holds the creator's page and, under it, each game. The main host lists
// games by one filter, by a sort and a tag or a creator, or by any other filters. A feed URL names
// the filters its feed is built from.
const pages = urlRows([
  { key: 'tag', main: '{scheme}://itch.io/games/{sort}/tag-{tag}.xml' },
  { key: 'tag', main: '{scheme}://itch.io/games/{sort}/tag-{tag}' },
  { key: 'creator', main: '{scheme}://itch.io/games/{sort}/by-{creator}.xml' },
  { key: 'creator', main: '{scheme}://itch.io/games/{sort}/by-{creator}' },
  {
    key: 'listing',
    main: '{scheme}://itch.io/games{/filters*}.xml',
    checks: { filters: isCombinedListing },
  },
  {
    key: 'listing',
    main: '{scheme}://itch.io/games{/filters*}',
    checks: { filters: isCombinedListing },
  },
  { key: 'creator', main: '{scheme}://itch.io/games/by-{creator}.xml' },
  { key: 'creator', main: '{scheme}://itch.io/games/by-{creator}' },
  { key: 'tag', main: '{scheme}://itch.io/games/tag-{tag}.xml' },
  { key: 'tag', main: '{scheme}://itch.io/games/tag-{tag}' },
  { key: 'platform', main: '{scheme}://itch.io/games/platform-{platform}.xml' },
  { key: 'platform', main: '{scheme}://itch.io/games/platform-{platform}' },
  { key: 'genre', main: '{scheme}://itch.io/games/genre-{genre}.xml' },
  { key: 'genre', main: '{scheme}://itch.io/games/genre-{genre}' },
  { key: 'madeWith', main: '{scheme}://itch.io/games/made-with-{engine}.xml' },
  { key: 'madeWith', main: '{scheme}://itch.io/games/made-with-{engine}' },
  { key: 'games', main: '{scheme}://itch.io/games/{sort}.xml' },
  { key: 'games', main: '{scheme}://itch.io/games/{sort}' },
  { key: 'games', main: '{scheme}://itch.io/games.xml' },
  { key: 'games', main: '{scheme}://itch.io/games' },
  { key: 'devlogs', main: '{scheme}://itch.io/devlogs.xml' },
  { key: 'devlogs', main: '{scheme}://itch.io/devlogs' },
  { key: 'section', main: '{scheme}://itch.io/{section}.xml' },
  { key: 'section', main: '{scheme}://itch.io/{section}{/tail*}' },
  { key: 'home', main: '{scheme}://itch.io{/tail*}' },
  { key: 'game', main: '{scheme}://{creator}.{domain}/{game}{/tail*}' },
  { key: 'creator', main: '{scheme}://{creator}.{domain}' },
])

export const itchio = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
