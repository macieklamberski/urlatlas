import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.dreamwidth.org/data/rss/', 'https://alice.dreamwidth.org/data/rss'],
]

describe('dreamwidth', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(dreamwidth, [value, expected], false)
    })

    it('should return undefined for a tag page of a journal', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'

      expect(dreamwidth.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the journal home', () => {
      const value = 'https://alice.dreamwidth.org/'

      expect(dreamwidth.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path under /data', () => {
      const value = 'https://alice.dreamwidth.org/data/foaf'

      expect(dreamwidth.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.dreamwidth.org/data/rss'

      expect(dreamwidth.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www', () => {
      const value = 'https://www.dreamwidth.org/data/rss'

      expect(dreamwidth.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://dreamwidth.org/data/rss'

      expect(dreamwidth.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/data/rss'

      expect(dreamwidth.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(dreamwidth, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a journal named in the path on its own host', () => {
      const value = 'https://www.dreamwidth.org/users/alice_b'
      const params = { journal: 'alice_b' }
      const expected = 'https://alice-b.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the tag feed of a journal named in the path on its own host', () => {
      const value = 'https://www.dreamwidth.org/~alice_b/tag/books'
      const params = {
        journal: 'alice_b',
        tag: 'books',
      }
      const expected = 'https://alice-b.dreamwidth.org/data/atom?tag=books'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS posts feed of the journal a tag page is on', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a journal', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/atom'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the userpics feed of a journal', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/userpics'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'
      const params = { tag: 'feedback' }
      const expected = 'https://alice.dreamwidth.org/data/rss?tag=feedback'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http journal', () => {
      const value = 'http://alice.dreamwidth.org/'
      const params = {}
      const expected = 'http://alice.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build on the journal host given for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice_b'
      const params = { host: 'alice-b.dreamwidth.org' }
      const expected = 'https://alice-b.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS posts feed of a journal named for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice_b'
      const params = { journal: 'alice-b' }
      const expected = 'https://alice-b.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a journal named for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/~alice'
      const params = { journal: 'alice' }
      const expected = 'https://alice.dreamwidth.org/data/atom'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the tag feed of a journal named for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice/tag/ghc09'
      const params = {
        journal: 'alice',
        tag: 'ghc09',
      }
      const expected = 'https://alice.dreamwidth.org/data/rss?tag=ghc09'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the userpics feed of a journal named for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice'
      const params = { journal: 'alice' }
      const expected = 'https://alice.dreamwidth.org/data/userpics'
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedUrl('userpics', { values: params })).toBe(expected)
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
      const pageFeeds = dreamwidth.forSite(value)

      expect(pageFeeds?.getFeedEntry('userpics', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(dreamwidth, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(dreamwidth, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(dreamwidth.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(dreamwidth, [value, expected], true)
      })
    })
  })
})
