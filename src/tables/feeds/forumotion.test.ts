import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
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

describe('forumotion', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(forumotion, [value, expected], false)
    })

    it('should return undefined for a page on a forum subdomain', () => {
      const value = 'https://example.forumotion.com/f12-general'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed type the table does not hold', () => {
      const value = 'https://example.forumotion.com/feed/?type=rdf'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/feed/'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an rss path on a custom domain', () => {
      const value = 'https://example.com/rss'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://forumactif.com/feed/'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.forumotion.com/feed/'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://cms.example.forumotion.com/feed/'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a domain outside the brands', () => {
      const value = 'https://example.1fr1.net/feed/'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the forum brand under another domain', () => {
      const value = 'https://example.forum.com/feed/'

      expect(forumotion.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(forumotion, [value, expected], true)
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

      expect(forumotion.getFeedUrl('forum', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
        forumId: '12',
      }
      const expected = 'https://example.forumotion.com/feed/?f=12&type=atom'

      expect(forumotion.getFeedUrl('forum', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS latest topics feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
      }
      const expected = 'https://example.forumotion.com/feed/'

      expect(forumotion.getFeedUrl('latest-topics', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom latest topics feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.forumotion.com',
      }
      const expected = 'https://example.forumotion.com/feed/?type=atom'

      expect(forumotion.getFeedUrl('latest-topics', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the latest topics feed of a forum on its own domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'forum.example.org',
      }
      const expected = 'http://forum.example.org/feed/'

      expect(forumotion.getFeedUrl('latest-topics', { values: value, format: 'rss' })).toBe(
        expected,
      )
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

      expect(forumotion.getFeedSpellings('forum', { values: value, format: 'rss' })).toEqual(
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
      const spellings = forumotion.getFeedSpellings('latest-topics', {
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
      const pageFeeds = forumotion.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the latest topics feed under the scheme of a page on its own domain', () => {
      const value = 'http://forum.example.org/t5-welcome'
      const expected = 'http://forum.example.org/feed/'
      const pageFeeds = forumotion.forSite(value)

      expect(pageFeeds?.getFeedUrl('latest-topics', { format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(forumotion, [value, expected], false)
    })

    it('should keep a latest topics feed over http', () => {
      const value = 'http://example.forumotion.com/feed/'

      expect(forumotion.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a forum feed already on its main URL', () => {
      const value = 'https://example.forumotion.com/feed/?f=12'

      expect(forumotion.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for an rss path on a custom domain', () => {
      const value = 'https://example.com/rss'

      expect(forumotion.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should drop www in front of a forum under http', () => {
      const value = 'http://www.example.forumotion.com/feed/'
      const expected = 'http://example.forumotion.com/feed/'

      expect(forumotion.getMainFeedUrl(value)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(forumotion, [value, expected], true)
      })
    })
  })
})
