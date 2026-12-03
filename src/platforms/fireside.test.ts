import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { fireside } from './fireside.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.fireside.fm/alicecast/rss', { key: 'fireside:podcast', format: 'rss' }],
  ['https://feeds.fireside.fm/assets/rss', { key: 'fireside:podcast', format: 'rss' }],
  ['http://feeds.fireside.fm/alicecast/rss', { key: 'fireside:podcast', format: 'rss' }],
  ['https://alicecast.fireside.fm/rss', { key: 'fireside:podcast', format: 'rss' }],
  ['http://alicecast.fireside.fm/rss', { key: 'fireside:podcast', format: 'rss' }],
  ['https://alicecast.fireside.fm/json', { key: 'fireside:podcast', format: 'json' }],
  ['http://alicecast.fireside.fm/json', { key: 'fireside:podcast', format: 'json' }],
  ['https://alice.fireside.fm/tags/example%20tag/rss', { key: 'fireside:tag' }],
  ['http://alice.fireside.fm/tags/example%20tag/rss', { key: 'fireside:tag' }],
  ['https://alice.fireside.fm/articles/rss', { key: 'fireside:blog' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.fireside.fm/bobcast/rss/', { key: 'fireside:podcast', format: 'rss' }],
  ['https://alice.fireside.fm/articles/rss/', { key: 'fireside:blog' }],
]

const feedMainUrls = [
  'https://feeds.fireside.fm/alicecast/rss',
  'https://alicecast.fireside.fm/json',
  'http://alicecast.fireside.fm/json',
  'https://alice.fireside.fm/tags/example%20tag/rss',
  'https://alice.fireside.fm/articles/rss',
]

const feedLeftAloneUrls = ['https://alicecast.fireside.fm/', 'https://example.com/json']

const pageCases: Array<PageCase> = [
  [
    'https://myshow.fireside.fm/',
    'podcast',
    { slug: 'myshow', domain: 'fireside.fm', scheme: 'https' },
  ],
  [
    'https://alice.fireside.fm/tags/example%20tag',
    'podcast',
    { slug: 'alice', domain: 'fireside.fm', tag: 'example tag', scheme: 'https' },
  ],
  [
    'https://alice.fireside.fm',
    'podcast',
    { slug: 'alice', domain: 'fireside.fm', scheme: 'https' },
  ],
  ['http://alice.fireside.fm', 'podcast', { slug: 'alice', domain: 'fireside.fm', scheme: 'http' }],
  [
    'https://alice.fireside.fm/episodes/some-episode',
    'podcast',
    { slug: 'alice', domain: 'fireside.fm', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.fireside.fm/',
  'https://example.com/',
  'https://blog.example.fireside.fm',
  'https://www.fireside.fm',
  'https://fireside.fm',
  'https://example.com',
  'https://fireside.fm/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  ['https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g', 'episode', { token: 'N8LaNbQY+MI2PkJ2g' }],
  [
    'https://player.fireside.fm/v2/ygwv5uru+zQL7_-bH',
    'episode',
    { version: 'v2', token: 'ygwv5uru+zQL7_-bH' },
  ],
  [
    'https://player.fireside.fm/v4/N8LaNbQY+MI2PkJ2g',
    'episode',
    { version: 'v4', token: 'N8LaNbQY+MI2PkJ2g' },
  ],
  [
    'https://player.fireside.fm/V3/N8LaNbQY+MI2PkJ2g',
    'episode',
    { version: 'V3', token: 'N8LaNbQY+MI2PkJ2g' },
  ],
  [
    'https://fireside.fm/player/v2/DiNRb69N+Dagp3z15',
    'episode',
    { version: 'v2', token: 'DiNRb69N+Dagp3z15' },
  ],
  ['https://fireside.fm/s/aHx_iT3N+3W9-AW7P/iframe', 'episode', { token: 'aHx_iT3N+3W9-AW7P' }],
  ['http://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g', 'episode', { token: 'N8LaNbQY+MI2PkJ2g' }],
  [
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g%2Fx',
    'episode',
    { token: 'N8LaNbQY+MI2PkJ2g/x' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g/', 'episode', { token: 'N8LaNbQY+MI2PkJ2g' }],
]

const refusedPlayerValues: Array<string> = [
  'https://player.fireside.fm/v3/DiNRb69N',
  'https://fireside.fm/player/v2/onlyoneside',
  'https://fireside.fm/player/v3',
  'https://player.fireside.fm/embed/DiNRb69N+Dagp3z15',
  'https://player.fireside.fm/v3x/N8LaNbQY+MI2PkJ2g',
  'https://player.fireside.fm/xv3/N8LaNbQY+MI2PkJ2g',
  'https://fireside.fm/podcasts',
  'https://player.fireside.fm.evil.test/v3/N8LaNbQY+MI2PkJ2g',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.fireside.fm/v3/x%2FN8LaNbQY+MI2PkJ2g',
    'https://player.fireside.fm/v3/x%2FN8LaNbQY+MI2PkJ2g',
  ],
  [
    'https://player.fireside.fm/v2/ygwv5uru+zQL7_-bH',
    'https://player.fireside.fm/v3/ygwv5uru+zQL7_-bH',
  ],
  [
    'https://player.fireside.fm/V3/N8LaNbQY+MI2PkJ2g',
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g',
  ],
  [
    'https://fireside.fm/player/v2/DiNRb69N+Dagp3z15',
    'https://player.fireside.fm/v3/DiNRb69N+Dagp3z15',
  ],
  [
    'https://fireside.fm/s/aHx_iT3N+3W9-AW7P/iframe',
    'https://player.fireside.fm/v3/aHx_iT3N+3W9-AW7P',
  ],
  [
    'http://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g',
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g/',
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g',
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alicecast.fireside.fm/rss', 'https://feeds.fireside.fm/alicecast/rss'],
  ['http://alicecast.fireside.fm/rss', 'https://feeds.fireside.fm/alicecast/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feeds.fireside.fm/bobcast/rss/', 'https://feeds.fireside.fm/bobcast/rss'],
]

describe('fireside', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(fireside, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://alicecast.fireside.fm/'

      expect(fireside.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on the feed host', () => {
      const value = 'https://feeds.fireside.fm/alicecast'

      expect(fireside.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://alice.fireside.fm/tags/example'

      expect(fireside.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a JSON feed on a nested subdomain', () => {
      const value = 'https://blog.example.fireside.fm/json'

      expect(fireside.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a JSON feed on the www host', () => {
      const value = 'https://www.fireside.fm/json'

      expect(fireside.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an RSS feed path on the apex', () => {
      const value = 'https://fireside.fm/rss'

      expect(fireside.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a JSON feed path on another host', () => {
      const value = 'https://example.com/json'

      expect(fireside.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an RSS feed path on another host', () => {
      const value = 'https://example.com/rss'

      expect(fireside.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(fireside, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a podcast on the feed host without a page', () => {
      const value = { slug: 'alicecast' }
      const expected = 'https://feeds.fireside.fm/alicecast/rss'

      expect(fireside.feeds.getFeedUrl('podcast', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the JSON feed without a page', () => {
      const value = { slug: 'alicecast' }
      const feedUrl = fireside.feeds.getFeedUrl('podcast', { values: value, format: 'json' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the blog feed without a page', () => {
      expect(fireside.feeds.getFeedUrl('blog')).toBeUndefined()
    })

    it('should return undefined for the RSS feed without a slug', () => {
      const value = {}

      expect(fireside.feeds.getFeedUrl('podcast', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of a podcast with its hint', () => {
      const value = { slug: 'alicecast' }
      const expected: FeedEntry = {
        uri: 'https://feeds.fireside.fm/alicecast/rss',
        hint: { key: 'fireside:podcast', format: 'rss' },
      }

      expect(fireside.feeds.getFeedEntry('podcast', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the RSS feed on the feed host for a show page', () => {
      const value = 'https://alicecast.fireside.fm/episodes'
      const params = { slug: 'alicecast' }
      const expected = 'https://feeds.fireside.fm/alicecast/rss'
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the RSS feed over https for an http show page', () => {
      const value = 'http://alicecast.fireside.fm/'
      const params = { slug: 'alicecast' }
      const expected = 'https://feeds.fireside.fm/alicecast/rss'
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the JSON feed on the host of a show page', () => {
      const value = 'https://alicecast.fireside.fm/episodes'
      const params = { slug: 'alicecast' }
      const expected = 'https://alicecast.fireside.fm/json'
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params, format: 'json' })).toBe(expected)
    })

    it('should keep the scheme of an http show page in the JSON feed', () => {
      const value = 'http://alicecast.fireside.fm/'
      const params = { slug: 'alicecast' }
      const expected = 'http://alicecast.fireside.fm/json'
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params, format: 'json' })).toBe(expected)
    })

    it('should build the blog feed on the host of a show page', () => {
      const value = 'https://alicecast.fireside.fm/episodes'
      const expected = 'https://alicecast.fireside.fm/articles/rss'
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should encode a space in the tag of a tag feed', () => {
      const value = 'https://alicecast.fireside.fm/tags/example%20tag'
      const params = { tag: 'example tag' }
      const expected = 'https://alicecast.fireside.fm/tags/example%20tag/rss'
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alicecast.fireside.fm/'
      const params = {}
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBeUndefined()
    })

    it('should return the RSS feed on the feed host and the show host when the slug is known', () => {
      const value = 'https://alicecast.fireside.fm/'
      const params = { slug: 'alicecast' }
      const expected: FeedSpellings = {
        uri: ['https://feeds.fireside.fm/alicecast/rss', 'https://alicecast.fireside.fm/rss'],
        hint: { key: 'fireside:podcast', format: 'rss' },
      }
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the RSS feed on the show host without a slug', () => {
      const value = 'https://alicecast.fireside.fm/'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://alicecast.fireside.fm/rss',
        hint: { key: 'fireside:podcast', format: 'rss' },
      }
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the JSON feed of a show page with its hint', () => {
      const value = 'https://alicecast.fireside.fm/'
      const params = { slug: 'alicecast' }
      const expected: FeedEntry = {
        uri: 'https://alicecast.fireside.fm/json',
        hint: { key: 'fireside:podcast', format: 'json' },
      }
      const pageFeeds = fireside.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('podcast', { values: params, format: 'json' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(fireside, [value, expected], false)
    })

    it('should write an http feed on the feed host over https', () => {
      const value = 'http://feeds.fireside.fm/alicecast/rss'
      const expected = 'https://feeds.fireside.fm/alicecast/rss'

      expect(getMainFeedUrl(value, [fireside])).toBe(expected)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(fireside, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [fireside])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(fireside, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(fireside.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(fireside.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://alice.fireside.fm/Tags/example%20tag'
      const page = fireside.pages.readUrl(value)

      expect(page?.key).toBe('podcast')
      expect(page?.isLenientMatch).toBe(true)
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(fireside.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(fireside.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(fireside.embeds, [value, expected], false)
    })

    it.todo('should refuse a token whose plus is escaped', () => {
      // `fireside.fm/player/v2/o5sVQfzy%2BKzqauAdJ` answers 404, and a check sees the decoded `+`,
      // so the table reads it and writes the escaped spelling into the main URL.
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(fireside.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(fireside.embeds, [value, expected], true)
      })
    })
  })
})
