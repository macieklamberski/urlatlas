import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedEntry, FeedFormat } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { insanejournal } from './insanejournal.js'

type InsanejournalKey = Parameters<typeof insanejournal.feeds.getFeedUrl>[0]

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
  'https://alice.insanejournal.com/data/rss',
  'http://alice.insanejournal.com/data/rss',
  'https://alice.insanejournal.com/data/rss?tag=alice%20bob',
  'https://alice.insanejournal.com/data/userpics',
  'https://asylums.insanejournal.com/example/data/rss',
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

const pageCases: Array<PageCase> = [
  [
    'https://example.insanejournal.com/',
    'journal',
    { host: 'example.insanejournal.com', scheme: 'https' },
  ],
  ['https://www.insanejournal.com/users/jane', 'pathJournal', { journal: 'jane' }],
  [
    'https://www.insanejournal.com/users/jane/tag/books',
    'pathJournal',
    { journal: 'jane', tag: 'books' },
  ],
  ['https://asylums.insanejournal.com/club/tag/books', 'asylum', { asylum: 'club', tag: 'books' }],
  ['https://www.insanejournal.com/asylum/club', 'asylum', { asylum: 'club' }],
  [
    'https://www.insanejournal.com/~jane/tag/books',
    'pathJournal',
    { journal: 'jane', tag: 'books' },
  ],
  [
    'https://www.insanejournal.com/asylum/club/tag/books',
    'asylum',
    { asylum: 'club', tag: 'books' },
  ],
  ['https://asylums.insanejournal.com/club', 'asylum', { asylum: 'club' }],
  ['https://feeds.insanejournal.com/news', 'syndicated', { journal: 'news' }],
  ['https://users.insanejournal.com/_alice_/', 'usersJournal', { journal: '_alice_' }],
  [
    'https://users.insanejournal.com/_alice_/tag/books',
    'usersJournal',
    { journal: '_alice_', tag: 'books' },
  ],
  [
    'https://alice.insanejournal.com',
    'journal',
    { host: 'alice.insanejournal.com', scheme: 'https' },
  ],
  [
    'https://anything.insanejournal.com/post',
    'journal',
    { host: 'anything.insanejournal.com', scheme: 'https' },
  ],
  ['https://www.insanejournal.com/users/bob', 'pathJournal', { journal: 'bob' }],
  ['https://www.insanejournal.com/~bob', 'pathJournal', { journal: 'bob' }],
  ['https://www.insanejournal.com/asylum/carol', 'asylum', { asylum: 'carol' }],
  ['https://www.insanejournal.com/community/carol', 'asylum', { asylum: 'carol' }],
  ['https://asylums.insanejournal.com/carol', 'asylum', { asylum: 'carol' }],
  ['https://feeds.insanejournal.com/example_feed', 'syndicated', { journal: 'example_feed' }],
  ['https://users.insanejournal.com/_bob_/', 'usersJournal', { journal: '_bob_' }],
  ['https://www.insanejournal.com/users/a%20b', 'pathJournal', { journal: 'a b' }],
  [
    'https://alice.insanejournal.com/123456.html',
    'journal',
    { host: 'alice.insanejournal.com', scheme: 'https' },
  ],
  [
    'https://alice.insanejournal.com/tag/photography',
    'journal',
    { host: 'alice.insanejournal.com', tag: 'photography', scheme: 'https' },
  ],
  [
    'https://www.insanejournal.com/users/alice/tag/photography',
    'pathJournal',
    { journal: 'alice', tag: 'photography' },
  ],
  [
    'https://alice.insanejournal.com/tag/caf%C3%A9',
    'journal',
    { host: 'alice.insanejournal.com', tag: 'café', scheme: 'https' },
  ],
  ['http://asylums.insanejournal.com/carol', 'asylum', { asylum: 'carol' }],
  ['http://feeds.insanejournal.com/example_feed', 'syndicated', { journal: 'example_feed' }],
  [
    'http://alice.insanejournal.com/',
    'journal',
    { host: 'alice.insanejournal.com', scheme: 'http' },
  ],
  [
    'https://alice.insanejournal.com/data/rss',
    'journal',
    { host: 'alice.insanejournal.com', scheme: 'https' },
  ],
  [
    'https://users.insanejournal.com/_alice_/data/atom?tag=dvd+sets',
    'usersJournal',
    { journal: '_alice_' },
  ],
  ['https://asylums.insanejournal.com/data/rss', 'asylum', { asylum: 'data' }],
  ['https://feeds.insanejournal.com/data/rss', 'syndicated', { journal: 'data' }],
  ['https://asylums.insanejournal.com/07example/data/userpics', 'asylum', { asylum: '07example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://insanejournal.com/users/bob', 'pathJournal', { journal: 'bob' }],
  ['https://www.insanejournal.com/Users/bob', 'pathJournal', { journal: 'bob' }],
  ['https://www.insanejournal.com/Asylum/carol', 'asylum', { asylum: 'carol' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.insanejournal.com',
  'https://users.insanejournal.com/',
  'https://users.insanejournal.com/robots.txt',
  'https://www.insanejournal.com/',
  'https://www.insanejournal.com/users/robots.txt',
  'https://www.insanejournal.com/asylum/robots.txt',
  'https://asylums.insanejournal.com/robots.txt',
  'https://feeds.insanejournal.com/robots.txt',
  'https://example.com/',
  'https://www.insanejournal.com',
  'https://asylums.insanejournal.com',
  'https://feeds.insanejournal.com',
  'https://insanejournal.com',
  'https://example.com',
  'https://www.insanejournal.com/~..',
  'https://www.insanejournal.com/random',
  'https://asylums.insanejournal.com/',
  'https://feeds.insanejournal.com/',
  'not-a-url',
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

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an asylum feed with www before the asylums host', () => {
      const value = 'https://www.asylums.insanejournal.com/example/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page of a journal', () => {
      const value = 'https://alice.insanejournal.com/tag/photography'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path under /data', () => {
      const value = 'https://alice.insanejournal.com/data/foaf'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a path on a journal subdomain', () => {
      const value = 'https://alice.insanejournal.com/bob/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an asylum page', () => {
      const value = 'https://asylums.insanejournal.com/carol'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed two segments deep on the asylums host', () => {
      const value = 'https://asylums.insanejournal.com/carol/extra/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a dotted name on the users host', () => {
      const value = 'https://users.insanejournal.com/robots.txt/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path at the root of the asylums host', () => {
      const value = 'https://asylums.insanejournal.com/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path at the root of the feeds host', () => {
      const value = 'https://feeds.insanejournal.com/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a userpics path at the root of the users host', () => {
      const value = 'https://users.insanejournal.com/data/userpics'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed path at the root of the asylums host', () => {
      const value = 'https://asylums.insanejournal.com/data/atom?tag=photography'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path at the root of the asylums host with a port', () => {
      const value = 'https://asylums.insanejournal.com:8080/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.insanejournal.com/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www', () => {
      const value = 'https://www.insanejournal.com/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a users path on www', () => {
      const value = 'https://www.insanejournal.com/users/bob/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://insanejournal.com/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a path on an asylums host of another site', () => {
      const value = 'https://asylums.example.com/carol/data/rss'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not-a-url'

      expect(insanejournal.feeds.getFeedHint(value)).toBeUndefined()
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
      const match = insanejournal.feeds.readUrl(value)

      expect(match?.values).toEqual(expected)
    })

    it('should read no journal for a feed of a journal subdomain', () => {
      const value = 'https://alice.insanejournal.com/data/rss'
      const expected = {
        scheme: 'https',
        host: 'alice.insanejournal.com',
      }
      const match = insanejournal.feeds.readUrl(value)

      expect(match?.values).toEqual(expected)
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed from a journal page that writes its own scheme', () => {
      const value = 'https://www.insanejournal.com/users/stark/'
      const expected = 'https://stark.insanejournal.com/data/rss'
      const page = insanejournal.pages.readUrl(value)

      expect(insanejournal.feeds.getFeedUrl('posts', { values: page?.values })).toBe(expected)
    })

    it.each(feedBuildCases)('should build the %s feed as %s', (key, format, value, expected) => {
      expect(insanejournal.feeds.getFeedUrl(key, { values: value, format })).toBe(expected)
    })

    it('should return undefined for the posts feed of a journal name that is no host label', () => {
      const value = {
        scheme: 'https',
        journal: 'a b',
      }
      const feedUrl = insanejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the posts feed of a dotted journal name', () => {
      const value = {
        scheme: 'https',
        journal: 'robots.txt',
      }
      const feedUrl = insanejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build the RSS posts feed of the journal a tag page is on', () => {
      const value = 'https://alice.insanejournal.com/tag/photography'
      const params = {}
      const expected = 'https://alice.insanejournal.com/data/rss'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a journal', () => {
      const value = 'https://alice.insanejournal.com/'
      const params = {}
      const expected = 'https://alice.insanejournal.com/data/atom'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the userpics feed of a journal', () => {
      const value = 'https://alice.insanejournal.com/'
      const params = {}
      const expected = 'https://alice.insanejournal.com/data/userpics'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = 'https://alice.insanejournal.com/tag/photography'
      const params = { tag: 'photography' }
      const expected = 'https://alice.insanejournal.com/data/rss?tag=photography'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should encode a space in the tag of an Atom tag feed', () => {
      const value = 'https://alice.insanejournal.com/'
      const params = { tag: 'dvd sets' }
      const expected = 'https://alice.insanejournal.com/data/atom?tag=dvd%20sets'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should encode a non-ASCII letter in a tag', () => {
      const value = 'https://alice.insanejournal.com/'
      const params = { tag: 'café' }
      const expected = 'https://alice.insanejournal.com/data/rss?tag=caf%C3%A9'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http journal', () => {
      const value = 'http://alice.insanejournal.com/'
      const params = {}
      const expected = 'http://alice.insanejournal.com/data/rss'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the posts feed under a journal on the feeds host of its http page', () => {
      const value = 'http://feeds.insanejournal.com/example_feed'
      const params = { journal: 'example_feed' }
      const expected = 'http://feeds.insanejournal.com/example_feed/data/rss'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the userpics feed under a journal on the users host', () => {
      const value = 'https://users.insanejournal.com/_alice_/'
      const params = { journal: '_alice_' }
      const expected = 'https://users.insanejournal.com/_alice_/data/userpics'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed of a journal named on www on its own subdomain', () => {
      const value = 'https://www.insanejournal.com/users/alice'
      const params = { journal: 'alice' }
      const expected = 'https://alice.insanejournal.com/data/rss'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the tag feed of a journal named on www on its own subdomain', () => {
      const value = 'https://www.insanejournal.com/users/alice/tag/books'
      const params = {
        journal: 'alice',
        tag: 'books',
      }
      const expected = 'https://alice.insanejournal.com/data/atom?tag=books'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the userpics feed of a journal named on the apex on its own subdomain', () => {
      const value = 'https://insanejournal.com/~alice'
      const params = { journal: 'alice' }
      const expected = 'https://alice.insanejournal.com/data/userpics'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed of an asylum named on www on the asylums host', () => {
      const value = 'https://www.insanejournal.com/asylum/carol'
      const params = { asylum: 'carol' }
      const expected = 'https://asylums.insanejournal.com/carol/data/rss'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed of the www root', () => {
      const value = 'https://www.insanejournal.com/'
      const params = {}
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should build the tag feed under a journal on the users host', () => {
      const value = 'https://users.insanejournal.com/_alice_/tag/books'
      const params = {
        journal: '_alice_',
        tag: 'books',
      }
      const expected = 'https://users.insanejournal.com/_alice_/data/atom?tag=books'
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed of an asylum on the host given', () => {
      const value = {
        scheme: 'https',
        host: 'asylums.insanejournal.com',
        journal: 'carol',
      }
      const expected = 'https://asylums.insanejournal.com/carol/data/rss'

      expect(insanejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.insanejournal.com/'
      const params = {}
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the posts feed at the root of the asylums host', () => {
      const value = 'https://asylums.insanejournal.com/'
      const params = {}
      const pageFeeds = insanejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}
      const feedUrl = insanejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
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
      const pageFeeds = insanejournal.feeds.forSite(value)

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
      expect(getMainFeedUrl(value, [insanejournal])).toBeUndefined()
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

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(insanejournal.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(insanejournal.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.insanejournal.com/Users/jane'
      const page = insanejournal.pages.readUrl(value)

      expect(page?.key).toBe('pathJournal')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(insanejournal.pages, [value, key, params], true)
      })
    })
  })
})
