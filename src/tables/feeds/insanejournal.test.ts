import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedFormat } from '../../types.js'
import { insanejournal } from './insanejournal.js'

type InsanejournalKey = Parameters<typeof insanejournal.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.insanejournal.com/data/rss', { key: 'insanejournal:posts', format: 'rss' }],
  ['http://alice.insanejournal.com/data/rss', { key: 'insanejournal:posts', format: 'rss' }],
  ['https://alice-b.insanejournal.com/data/atom', { key: 'insanejournal:posts', format: 'atom' }],
  [
    'https://alice.insanejournal.com/data/userpics',
    { key: 'insanejournal:userpics', format: 'atom' },
  ],
  [
    'https://alice.insanejournal.com/data/rss?tag=alice+bob',
    { key: 'insanejournal:posts-tag', format: 'rss' },
  ],
  [
    'https://alice.insanejournal.com/data/rss?tag=café',
    { key: 'insanejournal:posts-tag', format: 'rss' },
  ],
  [
    'https://alice.insanejournal.com/data/atom?tag=a+long+example+tag',
    { key: 'insanejournal:posts-tag', format: 'atom' },
  ],
  [
    'https://asylums.insanejournal.com/example/data/rss',
    { key: 'insanejournal:posts', format: 'rss' },
  ],
  [
    'https://asylums.insanejournal.com/07example/data/userpics',
    { key: 'insanejournal:userpics', format: 'atom' },
  ],
  [
    'https://asylums.insanejournal.com/example/data/atom?tag=contributor%3A+alice',
    { key: 'insanejournal:posts-tag', format: 'atom' },
  ],
  [
    'https://feeds.insanejournal.com/example_feed/data/rss',
    { key: 'insanejournal:posts', format: 'rss' },
  ],
  [
    'http://feeds.insanejournal.com/example_feed/data/atom',
    { key: 'insanejournal:posts', format: 'atom' },
  ],
  [
    'https://users.insanejournal.com/_alice/data/rss',
    { key: 'insanejournal:posts', format: 'rss' },
  ],
  [
    'https://users.insanejournal.com/_alice_/data/atom?tag=dvd+sets',
    { key: 'insanejournal:posts-tag', format: 'atom' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.insanejournal.com/data/rss/', { key: 'insanejournal:posts', format: 'rss' }],
]

const feedMainUrls = [
  'http://alice.insanejournal.com/data/rss',
  'https://alice.insanejournal.com/data/rss?tag=alice%20bob',
  'http://feeds.insanejournal.com/example_feed/data/atom',
  'https://users.insanejournal.com/_alice_/data/atom?tag=dvd%20sets',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.insanejournal.com/data/rss/', 'https://alice.insanejournal.com/data/rss'],
]

const feedLeftAloneUrls = [
  'https://alice.insanejournal.com/tag/photography',
  'https://example.com/data/rss',
]

// A page on www names an asylum or a journal, whose feeds live on their own hosts.
const feedBuildCases: Array<[InsanejournalKey, FeedFormat, UrlValues, string]> = [
  [
    'posts-tag',
    'rss',
    { asylum: 'example', tag: 'news' },
    'https://asylums.insanejournal.com/example/data/rss?tag=news',
  ],
  [
    'posts-tag',
    'atom',
    { asylum: 'example', tag: 'news' },
    'https://asylums.insanejournal.com/example/data/atom?tag=news',
  ],
  ['posts', 'rss', { asylum: 'example' }, 'https://asylums.insanejournal.com/example/data/rss'],
  ['posts', 'atom', { asylum: 'example' }, 'https://asylums.insanejournal.com/example/data/atom'],
  [
    'userpics',
    'atom',
    { asylum: 'example' },
    'https://asylums.insanejournal.com/example/data/userpics',
  ],
  [
    'posts-tag',
    'rss',
    { scheme: 'https', journal: 'alice', tag: 'photography' },
    'https://alice.insanejournal.com/data/rss?tag=photography',
  ],
  [
    'posts-tag',
    'atom',
    { scheme: 'https', journal: 'alice', tag: 'photography' },
    'https://alice.insanejournal.com/data/atom?tag=photography',
  ],
  [
    'posts',
    'rss',
    { scheme: 'https', journal: 'alice' },
    'https://alice.insanejournal.com/data/rss',
  ],
  [
    'posts',
    'atom',
    { scheme: 'https', journal: 'alice' },
    'https://alice.insanejournal.com/data/atom',
  ],
  [
    'userpics',
    'atom',
    { scheme: 'https', journal: 'alice' },
    'https://alice.insanejournal.com/data/userpics',
  ],
]

describe('insanejournal', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(insanejournal, [value, expected], false)
    })

    it('should return undefined for the journal home', () => {
      const value = 'https://alice.insanejournal.com/'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an asylum feed with www before the asylums host', () => {
      const value = 'https://www.asylums.insanejournal.com/example/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page of a journal', () => {
      const value = 'https://alice.insanejournal.com/tag/photography'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path under /data', () => {
      const value = 'https://alice.insanejournal.com/data/foaf'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a path on a journal subdomain', () => {
      const value = 'https://alice.insanejournal.com/bob/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an asylum page', () => {
      const value = 'https://asylums.insanejournal.com/carol'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed two segments deep on the asylums host', () => {
      const value = 'https://asylums.insanejournal.com/carol/extra/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a dotted name on the users host', () => {
      const value = 'https://users.insanejournal.com/robots.txt/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path at the root of the asylums host', () => {
      const value = 'https://asylums.insanejournal.com/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path at the root of the feeds host', () => {
      const value = 'https://feeds.insanejournal.com/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a userpics path at the root of the users host', () => {
      const value = 'https://users.insanejournal.com/data/userpics'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed path at the root of the asylums host', () => {
      const value = 'https://asylums.insanejournal.com/data/atom?tag=photography'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path at the root of the asylums host with a port', () => {
      const value = 'https://asylums.insanejournal.com:8080/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.insanejournal.com/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www', () => {
      const value = 'https://www.insanejournal.com/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a users path on www', () => {
      const value = 'https://www.insanejournal.com/users/bob/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://insanejournal.com/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a path on an asylums host of another site', () => {
      const value = 'https://asylums.example.com/carol/data/rss'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not-a-url'

      expect(insanejournal.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(insanejournal, [value, expected], true)
      })
    })
  })

  describe('readUrl', () => {
    it('should read the journal of a feed under a path', () => {
      const value = 'https://asylums.insanejournal.com/example/data/rss'
      const expected = {
        scheme: 'https',
        host: 'asylums.insanejournal.com',
        journal: 'example',
      }
      const match = insanejournal.readUrl(value)

      expect(match?.values).toEqual(expected)
    })

    it('should read no journal for a feed of a journal subdomain', () => {
      const value = 'https://alice.insanejournal.com/data/rss'
      const expected = {
        scheme: 'https',
        host: 'alice.insanejournal.com',
      }
      const match = insanejournal.readUrl(value)

      expect(match?.values).toEqual(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed as %s', (key, format, value, expected) => {
      expect(insanejournal.getFeedUrl(key, { values: value, format })).toBe(expected)
    })

    it('should build the RSS posts feed of the journal a tag page is on', () => {
      const value = 'https://alice.insanejournal.com/tag/photography'
      const params = {}
      const expected = 'https://alice.insanejournal.com/data/rss'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a journal', () => {
      const value = 'https://alice.insanejournal.com/'
      const params = {}
      const expected = 'https://alice.insanejournal.com/data/atom'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the userpics feed of a journal', () => {
      const value = 'https://alice.insanejournal.com/'
      const params = {}
      const expected = 'https://alice.insanejournal.com/data/userpics'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = 'https://alice.insanejournal.com/tag/photography'
      const params = { tag: 'photography' }
      const expected = 'https://alice.insanejournal.com/data/rss?tag=photography'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http journal', () => {
      const value = 'http://alice.insanejournal.com/'
      const params = {}
      const expected = 'http://alice.insanejournal.com/data/rss'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the posts feed under a journal on the feeds host of its http page', () => {
      const value = 'http://feeds.insanejournal.com/example_feed'
      const params = { journal: 'example_feed' }
      const expected = 'http://feeds.insanejournal.com/example_feed/data/rss'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the userpics feed under a journal on the users host', () => {
      const value = 'https://users.insanejournal.com/_alice_/'
      const params = { journal: '_alice_' }
      const expected = 'https://users.insanejournal.com/_alice_/data/userpics'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed of a journal named on www on its own subdomain', () => {
      const value = 'https://www.insanejournal.com/users/alice'
      const params = { journal: 'alice' }
      const expected = 'https://alice.insanejournal.com/data/rss'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the tag feed of a journal named on www on its own subdomain', () => {
      const value = 'https://www.insanejournal.com/users/alice/tag/books'
      const params = {
        journal: 'alice',
        tag: 'books',
      }
      const expected = 'https://alice.insanejournal.com/data/atom?tag=books'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the userpics feed of a journal named on the apex on its own subdomain', () => {
      const value = 'https://insanejournal.com/~alice'
      const params = { journal: 'alice' }
      const expected = 'https://alice.insanejournal.com/data/userpics'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed of an asylum named on www on the asylums host', () => {
      const value = 'https://www.insanejournal.com/asylum/carol'
      const params = { asylum: 'carol' }
      const expected = 'https://asylums.insanejournal.com/carol/data/rss'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed of the www root', () => {
      const value = 'https://www.insanejournal.com/'
      const params = {}
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should build the tag feed under a journal on the users host', () => {
      const value = 'https://users.insanejournal.com/_alice_/tag/books'
      const params = {
        journal: '_alice_',
        tag: 'books',
      }
      const expected = 'https://users.insanejournal.com/_alice_/data/atom?tag=books'
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed of an asylum on the host given', () => {
      const value = {
        scheme: 'https',
        host: 'asylums.insanejournal.com',
        journal: 'carol',
      }
      const expected = 'https://asylums.insanejournal.com/carol/data/rss'

      expect(insanejournal.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed at the root of the asylums host', () => {
      const value = 'https://asylums.insanejournal.com/'
      const params = {}
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the userpics feed of a journal with its hint', () => {
      const value = 'https://alice.insanejournal.com/'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://alice.insanejournal.com/data/userpics',
        hint: { key: 'insanejournal:userpics', format: 'atom' },
      }
      const pageFeeds = insanejournal.forSite(value)

      expect(pageFeeds?.getFeedEntry('userpics', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(insanejournal, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(insanejournal.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(insanejournal, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(insanejournal, [value, expected], true)
      })
    })
  })
})
