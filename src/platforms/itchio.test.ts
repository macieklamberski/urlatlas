import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectSchemeRead } from './cases.js'
import { itchio } from './itchio.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.itch.io/x-moon/devlog.rss', { key: 'itchio:devlog' }],
  ['http://alice.itch.io/x-moon/devlog.rss', { key: 'itchio:devlog' }],
  ['https://itch.io/games/by-alice.xml', { key: 'itchio:creator' }],
  ['https://itch.io/games/newest/by-alice.xml', { key: 'itchio:creator' }],
  ['https://itch.io/games/tag-horror.xml', { key: 'itchio:tag' }],
  ['https://itch.io/games/newest/tag-horror.xml', { key: 'itchio:tag' }],
  ['https://itch.io/games/top-rated/tag-pixel-art.xml', { key: 'itchio:tag' }],
  ['https://itch.io/games/new-and-popular/tag-horror.xml', { key: 'itchio:tag' }],
  ['https://itch.io/games/featured/tag-horror.xml', { key: 'itchio:tag' }],
  ['https://itch.io/games/newest/tag-foo.bar.xml', { key: 'itchio:tag' }],
  ['https://itch.io/games/platform-web.xml', { key: 'itchio:platform' }],
  ['https://itch.io/games/genre-puzzle.xml', { key: 'itchio:genre' }],
  ['https://itch.io/games/made-with-unity.xml', { key: 'itchio:made-with' }],
  ['https://itch.io/games.xml', { key: 'itchio:games' }],
  ['https://itch.io/games/newest.xml', { key: 'itchio:games' }],
  ['https://itch.io/games/newest/tag-horror/by-alice.xml', { key: 'itchio:games' }],
  [
    'https://itch.io/games/15-dollars-or-less/accessibility-highcontrast/genre-puzzle.xml',
    { key: 'itchio:games' },
  ],
  ['https://itch.io/devlogs.xml', { key: 'itchio:devlogs' }],
  ['https://itch.io/feed/featured.xml', { key: 'itchio:featured' }],
  ['https://itch.io/feed/new.xml', { key: 'itchio:new' }],
  ['https://itch.io/feed/sales.xml', { key: 'itchio:sales' }],
  ['https://itch.io/tools.xml', { key: 'itchio:section' }],
  ['https://itch.io/game-mods.xml', { key: 'itchio:section' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.itch.io/games/by-alice.xml', { key: 'itchio:creator' }],
  ['https://www.itch.io/games/tag-horror.xml', { key: 'itchio:tag' }],
  ['http://www.itch.io/games/free/tag-anime.xml', { key: 'itchio:tag' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.itch.io/games/by-alice.xml', 'http://itch.io/games/by-alice.xml'],
  ['https://www.itch.io/games/tag-horror.xml', 'https://itch.io/games/tag-horror.xml'],
  ['http://www.itch.io/games/free/tag-anime.xml', 'http://itch.io/games/free/tag-anime.xml'],
]

const feedLeftAloneUrls = [
  'https://itch.io/games/newest/tag-horror.xml/',
  'https://itch.io/tools.xml/',
]

const pageCases: Array<PageCase> = [
  [
    'https://itch.io/games/tag-horror/tag-pixel-art',
    'listing',
    { filters: ['tag-horror', 'tag-pixel-art'] },
  ],
  ['https://itch.io/games/newest/tag-horror', 'tag', { sort: 'newest', tag: 'horror' }],
  [
    'https://creator.itch.io/mygame',
    'game',
    { creator: 'creator', domain: 'itch.io', game: 'mygame', scheme: 'https' },
  ],
  [
    'https://creator.itch.io/',
    'creator',
    { creator: 'creator', domain: 'itch.io', scheme: 'https' },
  ],
  ['https://itch.io/games/by-creator', 'creator', { creator: 'creator' }],
  ['https://itch.io/games/tag-horror', 'tag', { tag: 'horror' }],
  ['https://itch.io/games/platform-linux', 'platform', { platform: 'linux' }],
  ['https://itch.io/games/genre-action', 'genre', { genre: 'action' }],
  ['https://itch.io/games/made-with-godot', 'madeWith', { engine: 'godot' }],
  ['https://itch.io/games/newest', 'games', { sort: 'newest' }],
  ['https://itch.io/games', 'games', {}],
  ['https://itch.io/devlogs', 'devlogs', {}],
  ['https://itch.io/blog', 'home', {}],
  ['https://itch.io/tools', 'section', { section: 'tools' }],
  ['https://itch.io/', 'home', {}],
  ['https://itch.io/games/newest/tag-foo.bar', 'tag', { sort: 'newest', tag: 'foo.bar' }],
  ['https://itch.io/games/platform-foo.bar', 'platform', { platform: 'foo.bar' }],
  ['https://itch.io/games/genre-foo.bar', 'genre', { genre: 'foo.bar' }],
  ['https://itch.io/games/made-with-foo.bar', 'madeWith', { engine: 'foo.bar' }],
  ['https://itch.io/games/newest.html', 'home', {}],
  ['https://itch.io/tools.html', 'home', {}],
  [
    'https://creator.itch.io/my.game',
    'game',
    { creator: 'creator', domain: 'itch.io', game: 'my.game', scheme: 'https' },
  ],
  ['https://alice.itch.io', 'creator', { creator: 'alice', domain: 'itch.io', scheme: 'https' }],
  [
    'https://alice.itch.io/x-moon',
    'game',
    { creator: 'alice', domain: 'itch.io', game: 'x-moon', scheme: 'https' },
  ],
  ['https://itch.io/games/newest/by-alice', 'creator', { sort: 'newest', creator: 'alice' }],
  [
    'https://bob.itch.io/a-tavern-for-tea',
    'game',
    { creator: 'bob', domain: 'itch.io', game: 'a-tavern-for-tea', scheme: 'https' },
  ],
  [
    'https://alice.itch.io/x-moon/devlog',
    'game',
    { creator: 'alice', domain: 'itch.io', game: 'x-moon', scheme: 'https' },
  ],
  [
    'http://alice.itch.io/x-moon',
    'game',
    { creator: 'alice', domain: 'itch.io', game: 'x-moon', scheme: 'http' },
  ],
  ['https://alice.itch.io/', 'creator', { creator: 'alice', domain: 'itch.io', scheme: 'https' }],
  ['https://itch.io/games/by-alice', 'creator', { creator: 'alice' }],
  ['https://itch.io/games/platform-web', 'platform', { platform: 'web' }],
  ['https://itch.io/games/genre-puzzle', 'genre', { genre: 'puzzle' }],
  ['https://itch.io/games/made-with-unity', 'madeWith', { engine: 'unity' }],
  ['https://itch.io/games/released', 'games', { sort: 'released' }],
  ['https://itch.io/games/in-development', 'games', { sort: 'in-development' }],
  ['https://itch.io/Blog', 'home', {}],
  ['https://itch.io/games/top-rated', 'games', { sort: 'top-rated' }],
  ['https://itch.io/games/Top-Rated', 'games', { sort: 'Top-Rated' }],
  ['https://itch.io/games/free', 'games', { sort: 'free' }],
  ['https://itch.io/Tools', 'section', { section: 'Tools' }],
  ['https://itch.io/game-assets', 'section', { section: 'game-assets' }],
  ['https://itch.io/soundtracks', 'section', { section: 'soundtracks' }],
  [
    'https://itch.io/games/top-rated/tag-pixel-art.xml',
    'tag',
    { sort: 'top-rated', tag: 'pixel-art' },
  ],
  ['https://itch.io/games/newest/tag-foo.bar.xml', 'tag', { sort: 'newest', tag: 'foo.bar' }],
  ['https://itch.io/games/newest/by-alice.xml', 'creator', { sort: 'newest', creator: 'alice' }],
  ['https://itch.io/games/by-alice.xml', 'creator', { creator: 'alice' }],
  [
    'https://itch.io/games/genre-puzzle/tag-horror.xml',
    'listing',
    { filters: ['genre-puzzle', 'tag-horror'] },
  ],
  ['https://itch.io/games/platform-web.xml', 'platform', { platform: 'web' }],
  ['https://itch.io/games/genre-puzzle.xml', 'genre', { genre: 'puzzle' }],
  ['https://itch.io/games/made-with-unity.xml', 'madeWith', { engine: 'unity' }],
  ['https://itch.io/games/newest.xml', 'games', { sort: 'newest' }],
  ['https://itch.io/games.xml', 'games', {}],
  ['https://itch.io/devlogs.xml', 'devlogs', {}],
  ['https://itch.io/tools.xml', 'section', { section: 'tools' }],
  ['https://itch.io/games/tag-caf%C3%A9', 'tag', { tag: 'café' }],
  ['https://itch.io/games/featured', 'games', { sort: 'featured' }],
  ['https://itch.io/game-mods', 'section', { section: 'game-mods' }],
  [
    'https://itch.io/games/tag-horror%2Fgore/tag-pixel-art',
    'listing',
    { filters: ['tag-horror/gore', 'tag-pixel-art'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.itch.io/games', 'games', {}],
  ['https://itch.io/Games/by-alice', 'creator', { creator: 'alice' }],
  ['https://itch.io/Games/tag-horror', 'tag', { tag: 'horror' }],
  ['https://itch.io/Games/platform-web', 'platform', { platform: 'web' }],
  ['https://itch.io/Games/genre-puzzle', 'genre', { genre: 'puzzle' }],
  ['https://itch.io/Games/made-with-unity', 'madeWith', { engine: 'unity' }],
  ['https://itch.io/Games/newest', 'games', { sort: 'newest' }],
  ['https://itch.io/Games', 'games', {}],
  ['https://itch.io/games/', 'games', {}],
  ['https://itch.io/Devlogs', 'devlogs', {}],
  ['https://itch.io/devlogs/', 'devlogs', {}],
  ['https://www.itch.io/', 'home', {}],
  ['https://www.itch.io/games/tag-horror.xml', 'tag', { tag: 'horror' }],
  ['http://www.itch.io/games/free/tag-anime.xml', 'tag', { sort: 'free', tag: 'anime' }],
]

const refusedPageValues: Array<string> = [
  'https://a.b.itch.io/',
  'https://example.com/',
  'https://example.com',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://itch.io/games.xml', 'https://itch.io/games'],
  ['https://itch.io/devlogs.xml', 'https://itch.io/devlogs'],
  ['https://itch.io/tools.xml', 'https://itch.io/tools'],
  ['https://itch.io/games/newest.xml', 'https://itch.io/games/newest'],
  ['https://itch.io/games/newest/tag-horror.xml', 'https://itch.io/games/newest/tag-horror'],
  ['https://itch.io/games/newest/by-alice.xml', 'https://itch.io/games/newest/by-alice'],
  [
    'https://itch.io/games/tag-horror/tag-pixel-art.xml',
    'https://itch.io/games/tag-horror/tag-pixel-art',
  ],
  ['https://itch.io/games/by-alice.xml', 'https://itch.io/games/by-alice'],
  ['https://itch.io/games/tag-horror.xml', 'https://itch.io/games/tag-horror'],
  ['https://itch.io/games/platform-web.xml', 'https://itch.io/games/platform-web'],
  ['https://itch.io/games/genre-puzzle.xml', 'https://itch.io/games/genre-puzzle'],
  ['https://itch.io/games/made-with-unity.xml', 'https://itch.io/games/made-with-unity'],
]

describe('itchio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(itchio, [value, expected], false)
    })

    it('should return undefined for the site blog feed', () => {
      const value = 'https://itch.io/blog.rss'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site updates feed', () => {
      const value = 'https://itch.io/updates.rss'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site digest feed', () => {
      const value = 'https://itch.io/digest.rss'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a curated feed no row lists', () => {
      const value = 'https://itch.io/feed/popular.xml'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the games page', () => {
      const value = 'https://itch.io/games'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a listing page', () => {
      const value = 'https://itch.io/games/newest/tag-horror'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a game page', () => {
      const value = 'https://alice.itch.io/x-moon'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a creator page', () => {
      const value = 'https://alice.itch.io/'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a devlog feed path on the main host', () => {
      const value = 'https://itch.io/x-moon/devlog.rss'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a devlog feed on a nested subdomain', () => {
      const value = 'https://a.b.itch.io/x-moon/devlog.rss'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed path on a creator subdomain', () => {
      const value = 'https://alice.itch.io/games/tag-horror.xml'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a listing feed path on a creator subdomain', () => {
      const value = 'https://alice.itch.io/games/newest/tag-horror.xml'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a listing feed path on another host', () => {
      const value = 'https://example.com/games/newest/tag-horror.xml'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not-a-url'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a single-segment feed that is no section', () => {
      const value = 'https://itch.io/sitemap.xml'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the section hint for a section in another case', () => {
      const value = 'https://itch.io/Game-Assets.xml'
      const expected: FeedHint = { key: 'itchio:section' }

      expect(itchio.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the tag hint for a sort in another case', () => {
      const value = 'https://itch.io/games/Top-Rated/tag-horror.xml'
      const expected: FeedHint = { key: 'itchio:tag' }

      expect(itchio.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the games hint for a tag listing under a first filter that is no sort', () => {
      const value = 'https://itch.io/games/genre-puzzle/tag-pixel-art.xml'
      const expected: FeedHint = { key: 'itchio:games' }

      expect(itchio.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the games hint for a creator listing under a first filter that is no sort', () => {
      const value = 'https://itch.io/games/tag-horror/by-alice.xml'
      const expected: FeedHint = { key: 'itchio:games' }

      expect(itchio.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the games hint for a single filter that is no sort', () => {
      const value = 'https://itch.io/games/last-7-days.xml'
      const expected: FeedHint = { key: 'itchio:games' }

      expect(itchio.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a tag feed with its route in another letter case', () => {
      const value = 'https://itch.io/Games/newest/tag-horror.xml'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the featured feed with its path in another letter case', () => {
      const value = 'https://itch.io/Feed/Featured.xml'

      expect(itchio.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(itchio, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the devlog feed of a game', () => {
      const value = { game: 'x-moon' }
      const expected = 'https://alice.itch.io/x-moon/devlog.rss'
      const pageFeeds = itchio.feeds.forSite('https://alice.itch.io/x-moon')

      expect(pageFeeds?.getFeedUrl('devlog', { values: value })).toBe(expected)
    })

    it('should keep the scheme of an http game page', () => {
      const value = { game: 'x-moon' }
      const expected = 'http://alice.itch.io/x-moon/devlog.rss'
      const pageFeeds = itchio.feeds.forSite('http://alice.itch.io/x-moon')

      expect(pageFeeds?.getFeedUrl('devlog', { values: value })).toBe(expected)
    })

    it('should build the games feed of a creator', () => {
      const value = { creator: 'alice' }
      const expected = 'https://itch.io/games/by-alice.xml'

      expect(itchio.feeds.getFeedUrl('creator', { values: value })).toBe(expected)
    })

    it('should build the sorted games feed of a creator', () => {
      const value = {
        creator: 'alice',
        sort: 'newest',
      }
      const expected = 'https://itch.io/games/newest/by-alice.xml'

      expect(itchio.feeds.getFeedUrl('creator', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'horror' }
      const expected = 'https://itch.io/games/tag-horror.xml'

      expect(itchio.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the sorted feed of a tag', () => {
      const value = {
        tag: 'horror',
        sort: 'newest',
      }
      const expected = 'https://itch.io/games/newest/tag-horror.xml'

      expect(itchio.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a platform', () => {
      const value = { platform: 'web' }
      const expected = 'https://itch.io/games/platform-web.xml'

      expect(itchio.feeds.getFeedUrl('platform', { values: value })).toBe(expected)
    })

    it('should build the feed of a genre', () => {
      const value = { genre: 'puzzle' }
      const expected = 'https://itch.io/games/genre-puzzle.xml'

      expect(itchio.feeds.getFeedUrl('genre', { values: value })).toBe(expected)
    })

    it('should build the feed of an engine', () => {
      const value = { engine: 'unity' }
      const expected = 'https://itch.io/games/made-with-unity.xml'

      expect(itchio.feeds.getFeedUrl('made-with', { values: value })).toBe(expected)
    })

    it('should build the games feed', () => {
      const expected = 'https://itch.io/games.xml'

      expect(itchio.feeds.getFeedUrl('games')).toBe(expected)
    })

    it('should build the sorted games feed', () => {
      const value = { sort: 'newest' }
      const expected = 'https://itch.io/games/newest.xml'

      expect(itchio.feeds.getFeedUrl('games', { values: value })).toBe(expected)
    })

    it('should encode a slash inside a listing filter', () => {
      const value = { filters: ['tag-horror/gore', 'tag-pixel-art'] }
      const expected = 'https://itch.io/games/tag-horror%2Fgore/tag-pixel-art.xml'

      expect(itchio.feeds.getFeedUrl('games', { values: value })).toBe(expected)
    })

    it('should build the feed of a listing with several filters', () => {
      const value = { filters: 'newest/tag-horror/by-alice' }
      const expected = 'https://itch.io/games/newest/tag-horror/by-alice.xml'

      expect(itchio.feeds.getFeedUrl('games', { values: value })).toBe(expected)
    })

    it('should build the devlogs feed', () => {
      const expected = 'https://itch.io/devlogs.xml'

      expect(itchio.feeds.getFeedUrl('devlogs')).toBe(expected)
    })

    it('should build the featured feed', () => {
      const expected = 'https://itch.io/feed/featured.xml'

      expect(itchio.feeds.getFeedUrl('featured')).toBe(expected)
    })

    it('should build the new feed', () => {
      const expected = 'https://itch.io/feed/new.xml'

      expect(itchio.feeds.getFeedUrl('new')).toBe(expected)
    })

    it('should build the sales feed', () => {
      const expected = 'https://itch.io/feed/sales.xml'

      expect(itchio.feeds.getFeedUrl('sales')).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = { section: 'tools' }
      const expected = 'https://itch.io/tools.xml'

      expect(itchio.feeds.getFeedUrl('section', { values: value })).toBe(expected)
    })

    it('should return undefined for the section feed of a name that is no section', () => {
      const value = { section: 'sitemap' }

      expect(itchio.feeds.getFeedUrl('section', { values: value })).toBeUndefined()
    })

    it('should build the unsorted feed of a tag for a sort that is no sort', () => {
      const value = {
        tag: 'horror',
        sort: 'genre-puzzle',
      }
      const expected = 'https://itch.io/games/tag-horror.xml'

      expect(itchio.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [itchio])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(itchio, [value, expected], false)
    })

    it('should keep a devlog feed over https', () => {
      const value = 'https://alice.itch.io/x-moon/devlog.rss'

      expect(getMainFeedUrl(value, [itchio])).toBe(value)
    })

    it('should keep a devlog feed over http', () => {
      const value = 'http://alice.itch.io/x-moon/devlog.rss'

      expect(getMainFeedUrl(value, [itchio])).toBe(value)
    })

    it('should return undefined for a listing feed path on another host', () => {
      const value = 'https://example.com/games/newest/tag-horror.xml'

      expect(getMainFeedUrl(value, [itchio])).toBeUndefined()
    })

    it('should return undefined for a single-segment feed that is no section', () => {
      const value = 'http://www.itch.io/sitemap.xml'

      expect(getMainFeedUrl(value, [itchio])).toBeUndefined()
    })

    it('should write a section feed on the www host as its main URL', () => {
      const value = 'http://www.itch.io/tools.xml'
      const expected = 'http://itch.io/tools.xml'

      expect(getMainFeedUrl(value, [itchio])).toBe(expected)
    })

    it('should write a tag listing under a first filter that is no sort as its main URL', () => {
      const value = 'http://www.itch.io/games/genre-puzzle/tag-anime.xml'
      const expected = 'http://itch.io/games/genre-puzzle/tag-anime.xml'

      expect(getMainFeedUrl(value, [itchio])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(itchio, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(itchio.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(itchio.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(itchio.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://itch.io/Games/tag-horror/tag-pixel-art'
      const page = itchio.pages.readUrl(value)

      expect(page?.key).toBe('listing')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(itchio.pages, [value, key, params], true)
      })
    })
  })
})
