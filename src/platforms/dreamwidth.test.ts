import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { dreamwidth } from './dreamwidth.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.dreamwidth.org/data/rss', { key: 'dreamwidth:posts', format: 'rss' }],
  ['http://alice.dreamwidth.org/data/rss', { key: 'dreamwidth:posts', format: 'rss' }],
  ['https://alice.dreamwidth.org/data/atom', { key: 'dreamwidth:posts', format: 'atom' }],
  ['https://alice-b.dreamwidth.org/data/atom', { key: 'dreamwidth:posts', format: 'atom' }],
  [
    'https://alice.dreamwidth.org/data/rss?tag=feedback',
    { key: 'dreamwidth:posts-tag', format: 'rss' },
  ],
  ['https://bob.dreamwidth.org/data/rss?tag=café', { key: 'dreamwidth:posts-tag', format: 'rss' }],
  [
    'https://alice.dreamwidth.org/data/atom?tag=fandom%3A+example',
    { key: 'dreamwidth:posts-tag', format: 'atom' },
  ],
  ['https://alice.dreamwidth.org/data/userpics', { key: 'dreamwidth:userpics', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.dreamwidth.org/data/rss/', { key: 'dreamwidth:posts', format: 'rss' }],
  [
    'https://alice.dreamwidth.org/data/atom/?tag=news',
    { key: 'dreamwidth:posts-tag', format: 'atom' },
  ],
]

const feedMainUrls = [
  'https://alice.dreamwidth.org/data/rss',
  'http://alice.dreamwidth.org/data/rss',
  'https://alice.dreamwidth.org/data/atom',
  'https://alice.dreamwidth.org/data/rss?tag=feedback',
  'https://alice.dreamwidth.org/data/userpics',
]

const feedLeftAloneUrls = [
  'https://alice.dreamwidth.org/tag/feedback',
  'https://example.com/data/rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.dreamwidth.org/',
    'journal',
    { host: 'example.dreamwidth.org', scheme: 'https' },
  ],
  [
    'https://www.dreamwidth.org/users/alice/tag/books',
    'journal',
    { username: 'alice', tag: 'books' },
  ],
  [
    'https://example.dreamwidth.org/tag/books',
    'journal',
    { host: 'example.dreamwidth.org', tag: 'books', scheme: 'https' },
  ],
  ['https://www.dreamwidth.org/users/some_user', 'journal', { username: 'some_user' }],
  ['https://alice.dreamwidth.org', 'journal', { host: 'alice.dreamwidth.org', scheme: 'https' }],
  ['https://www.dreamwidth.org/users/carol_jones', 'journal', { username: 'carol_jones' }],
  ['https://www.dreamwidth.org/~carol-jones', 'journal', { username: 'carol-jones' }],
  ['https://www.dreamwidth.org/~carol@alice', 'journal', { username: 'carol@alice' }],
  ['https://www.dreamwidth.org/~www', 'journal', { username: 'www' }],
  ['http://alice.dreamwidth.org', 'journal', { host: 'alice.dreamwidth.org', scheme: 'http' }],
  [
    'https://alice.dreamwidth.org/123456.html',
    'journal',
    { host: 'alice.dreamwidth.org', scheme: 'https' },
  ],
  [
    'https://bob.dreamwidth.org/tag/ghc09',
    'journal',
    { host: 'bob.dreamwidth.org', tag: 'ghc09', scheme: 'https' },
  ],
  [
    'https://bob.dreamwidth.org/tag/caf%C3%A9',
    'journal',
    { host: 'bob.dreamwidth.org', tag: 'café', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://dreamwidth.org/users/some_user', 'journal', { username: 'some_user' }],
  ['https://dreamwidth.org/users/carol_jones', 'journal', { username: 'carol_jones' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.dreamwidth.org',
  'https://www.dreamwidth.org/',
  'https://www.dreamwidth.org/users/robots.txt',
  'https://example.com/',
  'https://blog.example.dreamwidth.org',
  'https://www.dreamwidth.org',
  'https://dreamwidth.org',
  'https://example.com',
  'https://www.dreamwidth.org/~..',
  'https://www.dreamwidth.org/random',
  'not-a-url',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.dreamwidth.org/data/rss/', 'https://alice.dreamwidth.org/data/rss'],
]

describe('dreamwidth', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = dreamwidth.feeds.readUrl(value)

      expect(dreamwidth.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a tag page of a journal', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the journal home', () => {
      const value = 'https://alice.dreamwidth.org/'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path under /data', () => {
      const value = 'https://alice.dreamwidth.org/data/foaf'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.dreamwidth.org/data/rss'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www', () => {
      const value = 'https://www.dreamwidth.org/data/rss'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://dreamwidth.org/data/rss'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/data/rss'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(dreamwidth.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a journal named in the path on its own host', () => {
      const value = 'https://www.dreamwidth.org/users/alice_b'
      const params = { journal: 'alice_b' }
      const expected = 'https://alice-b.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the tag feed of a journal named in the path on its own host', () => {
      const value = 'https://www.dreamwidth.org/~alice_b/tag/books'
      const params = {
        journal: 'alice_b',
        tag: 'books',
      }
      const expected = 'https://alice-b.dreamwidth.org/data/atom?tag=books'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS posts feed of the journal a tag page is on', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a journal', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/atom'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the userpics feed of a journal', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/userpics'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'
      const params = { tag: 'feedback' }
      const expected = 'https://alice.dreamwidth.org/data/rss?tag=feedback'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep a colon and encode a space in the tag of an Atom tag feed', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = { tag: 'fandom: example' }
      const expected = 'https://alice.dreamwidth.org/data/atom?tag=fandom:%20example'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should encode a non-ASCII letter in a tag', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = { tag: 'café' }
      const expected = 'https://alice.dreamwidth.org/data/rss?tag=caf%C3%A9'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http journal', () => {
      const value = 'http://alice.dreamwidth.org/'
      const params = {}
      const expected = 'http://alice.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build on the journal host given for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice_b'
      const params = { host: 'alice-b.dreamwidth.org' }
      const expected = 'https://alice-b.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS posts feed of a journal named for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice_b'
      const params = { journal: 'alice-b' }
      const expected = 'https://alice-b.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a journal named for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/~alice'
      const params = { journal: 'alice' }
      const expected = 'https://alice.dreamwidth.org/data/atom'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the tag feed of a journal named for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice/tag/ghc09'
      const params = {
        journal: 'alice',
        tag: 'ghc09',
      }
      const expected = 'https://alice.dreamwidth.org/data/rss?tag=ghc09'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the userpics feed of a journal named for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice'
      const params = { journal: 'alice' }
      const expected = 'https://alice.dreamwidth.org/data/userpics'
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params })).toBe(expected)
    })

    it('should return undefined for a journal name with a dot', () => {
      const value = 'https://www.dreamwidth.org/users/alice'
      const params = { journal: 'a.b' }
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(dreamwidth.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the userpics feed of a journal with its hint', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://alice.dreamwidth.org/data/userpics',
        hint: { key: 'dreamwidth:userpics', format: 'atom' },
      }
      const pageFeeds = dreamwidth.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('userpics', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = dreamwidth.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [dreamwidth])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = dreamwidth.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [dreamwidth])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [dreamwidth])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [dreamwidth])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.dreamwidth.org/Users/carol_jones'
      const expected = 'journal'
      const page = dreamwidth.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = dreamwidth.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(dreamwidth.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = dreamwidth.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
