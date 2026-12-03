import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { forumotion } from './forumotion.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.forumotion.com/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  ['http://example.forumotion.com/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  [
    'https://example.forumactif.org/feed/?type=atom',
    { key: 'forumotion:latest-topics', format: 'atom' },
  ],
  ['https://example.forumeiros.com/feed/?f=12', { key: 'forumotion:forum', format: 'rss' }],
  [
    'https://example.ahlamontada.com/feed/?f=12&type=atom',
    { key: 'forumotion:forum', format: 'atom' },
  ],
  [
    'https://example.forumactif.fr/feed/?type=atom&f=12',
    { key: 'forumotion:forum', format: 'atom' },
  ],
  ['https://example.ahlamontada.net/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  ['https://example.foroactivo.com/feed/?f=12', { key: 'forumotion:forum', format: 'rss' }],
  ['https://example.foroactivo.com.es/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  [
    'https://example.forumattivo.it/feed/?type=atom',
    { key: 'forumotion:latest-topics', format: 'atom' },
  ],
  ['https://example.forumgratuit.org/feed/?f=12', { key: 'forumotion:forum', format: 'rss' }],
  ['https://example.forum2x2.ru/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  ['https://example.forum.co.ee/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  ['https://example.actieforum.com/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  ['https://example.thai-forum.net/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  ['https://example.forumotion.co.uk/feed/', { key: 'forumotion:latest-topics', format: 'rss' }],
  ['https://example.forumactif.com/rss', { key: 'forumotion:latest-topics', format: 'rss' }],
  [
    'https://example.forumactif.com/rss?type=atom',
    { key: 'forumotion:latest-topics', format: 'atom' },
  ],
  ['https://example.forumeiros.com/rss?tt=1', { key: 'forumotion:latest-topics', format: 'rss' }],
  ['https://example.forumotion.com/rss?f=12', { key: 'forumotion:forum', format: 'rss' }],
  [
    'https://example.forumotion.com/rss?f=12&type=atom',
    { key: 'forumotion:forum', format: 'atom' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://example.forumotion.net/feed', { key: 'forumotion:latest-topics', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.forumactif.com/rss', 'https://example.forumactif.com/feed/'],
  ['http://example.forumactif.com/rss', 'http://example.forumactif.com/feed/'],
  [
    'https://example.forumactif.com/rss?type=atom',
    'https://example.forumactif.com/feed/?type=atom',
  ],
  ['https://example.forumotion.com/rss?f=12', 'https://example.forumotion.com/feed/?f=12'],
  [
    'https://example.forumotion.com/rss?f=12&type=atom',
    'https://example.forumotion.com/feed/?f=12&type=atom',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.forumotion.net/feed', 'https://example.forumotion.net/feed/'],
]

const pageCases: Array<PageCase> = [
  [
    'https://alice.forumotion.com/f104-the-nexus',
    'forum',
    {
      host: 'alice.forumotion.com',
      forumId: '104',
      slug: 'the-nexus',
      scheme: 'https',
    },
  ],
  [
    'https://alice.forumotion.com/f104p20-the-nexus',
    'forum',
    {
      host: 'alice.forumotion.com',
      forumId: '104',
      page: '20',
      slug: 'the-nexus',
      scheme: 'https',
    },
  ],
  [
    'https://alice.forumotion.com/t550-i-have-returned',
    'topic',
    {
      host: 'alice.forumotion.com',
      topicId: '550',
      slug: 'i-have-returned',
      scheme: 'https',
    },
  ],
  [
    'https://alice.forumotion.com/f99999-zzqq',
    'forum',
    {
      host: 'alice.forumotion.com',
      forumId: '99999',
      slug: 'zzqq',
      scheme: 'https',
    },
  ],
  [
    'https://alice.forumotion.com/c6-frontdesk',
    'board',
    { host: 'alice.forumotion.com', scheme: 'https' },
  ],
  ['https://alice.forumotion.com/', 'board', { host: 'alice.forumotion.com', scheme: 'https' }],
  [
    'https://example.forumotion.com/rss?f=12&type=atom',
    'board',
    { host: 'example.forumotion.com', scheme: 'https' },
  ],
  [
    'https://example.forumactif.fr/rss?f=12&type=atom',
    'board',
    { host: 'example.forumactif.fr', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.forumotion.com/', 'platform', { domain: 'forumotion.com', scheme: 'https' }],
]

const refusedPageValues: Array<string> = ['https://www.example.com/', 'not-a-url']

const rootPageCases: Array<PageCase> = [
  [
    'https://alice.forumotion.com/f104-the-nexus',
    'forum',
    { forumId: '104', slug: 'the-nexus', scheme: 'https', host: 'alice.forumotion.com' },
  ],
  [
    'https://alice.forumotion.com/f104p20-the-nexus',
    'forum',
    {
      forumId: '104',
      page: '20',
      slug: 'the-nexus',
      scheme: 'https',
      host: 'alice.forumotion.com',
    },
  ],
  [
    'https://alice.forumotion.com/t550-i-have-returned',
    'topic',
    { topicId: '550', slug: 'i-have-returned', scheme: 'https', host: 'alice.forumotion.com' },
  ],
  [
    'https://alice.forumotion.com/f99999-zzqq',
    'forum',
    { forumId: '99999', slug: 'zzqq', scheme: 'https', host: 'alice.forumotion.com' },
  ],
]

describe('forumotion', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = forumotion.feeds.readUrl(value)

      expect(forumotion.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a page on a forum subdomain', () => {
      const value = 'https://example.forumotion.com/f12-general'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed type the table does not hold', () => {
      const value = 'https://example.forumotion.com/feed/?type=rdf'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/feed/'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an rss path on a custom domain', () => {
      const value = 'https://example.com/rss'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://forumactif.com/feed/'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.forumotion.com/feed/'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://cms.example.forumotion.com/feed/'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a domain outside the brands', () => {
      const value = 'https://example.1fr1.net/feed/'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the forum brand under another domain', () => {
      const value = 'https://example.forum.com/feed/'

      expect(forumotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(forumotion.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
        forumId: '12',
      }
      const expected = 'https://example.forumotion.com/feed/?f=12'

      expect(forumotion.feeds.getFeedUrl('forum', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
        forumId: '12',
      }
      const expected = 'https://example.forumotion.com/feed/?f=12&type=atom'

      expect(forumotion.feeds.getFeedUrl('forum', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the forum feed without a forum id', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
      }

      expect(forumotion.feeds.getFeedUrl('forum', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should build the RSS latest topics feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
      }
      const expected = 'https://example.forumotion.com/feed/'

      expect(forumotion.feeds.getFeedUrl('latest-topics', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom latest topics feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
      }
      const expected = 'https://example.forumotion.com/feed/?type=atom'

      expect(forumotion.feeds.getFeedUrl('latest-topics', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the latest topics feed of a forum on its own domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'forum.example.org',
      }
      const expected = 'http://forum.example.org/feed/'

      expect(forumotion.feeds.getFeedUrl('latest-topics', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined for the latest topics feed without a host', () => {
      const value = {}
      const feedUrl = forumotion.feeds.getFeedUrl('latest-topics', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS forum feed at /feed/ and at /rss', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
        forumId: '12',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.forumotion.com/feed/?f=12',
          'https://example.forumotion.com/rss?f=12',
        ],
        hint: {
          key: 'forumotion:forum',
          format: 'rss',
        },
      }

      expect(forumotion.feeds.getFeedSpellings('forum', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the Atom latest topics feed at /feed/ and at /rss', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.forumotion.com/feed/?type=atom',
          'https://example.forumotion.com/rss?type=atom',
        ],
        hint: {
          key: 'forumotion:latest-topics',
          format: 'atom',
        },
      }
      const spellings = forumotion.feeds.getFeedSpellings('latest-topics', {
        values: value,
        format: 'atom',
      })

      expect(spellings).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the forum feed on the host of a forum page', () => {
      const value = 'https://alice.forumotion.com/f12-general'
      const params = { forumId: '12' }
      const expected = 'https://alice.forumotion.com/feed/?f=12&type=atom'
      const pageFeeds = forumotion.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the latest topics feed under the scheme of a page on its own domain', () => {
      const value = 'http://forum.example.org/t5-welcome'
      const expected = 'http://forum.example.org/feed/'
      const pageFeeds = forumotion.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('latest-topics', { format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = forumotion.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [forumotion])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a latest topics feed already on its main URL', () => {
      const value = 'https://example.forumotion.com/feed/'

      expect(getMainFeedUrl(value, [forumotion])).toBe(value)
    })

    it('should keep a latest topics feed over http', () => {
      const value = 'http://example.forumotion.com/feed/'

      expect(getMainFeedUrl(value, [forumotion])).toBe(value)
    })

    it('should keep a forum feed already on its main URL', () => {
      const value = 'https://example.forumotion.com/feed/?f=12'

      expect(getMainFeedUrl(value, [forumotion])).toBe(value)
    })

    it('should return undefined for an rss path on a custom domain', () => {
      const value = 'https://example.com/rss'

      expect(getMainFeedUrl(value, [forumotion])).toBeUndefined()
    })

    it('should drop www in front of a forum under http', () => {
      const value = 'http://www.example.forumotion.com/feed/'
      const expected = 'http://example.forumotion.com/feed/'

      expect(getMainFeedUrl(value, [forumotion])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [forumotion])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = forumotion.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(forumotion.pages.readUrl(value)).toBeUndefined()
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = forumotion.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://alice.forumotion.com/F104-the-nexus'
      const page = forumotion.pages.readUrl(value)

      expect(page?.key).toBe('forum')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = forumotion.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
