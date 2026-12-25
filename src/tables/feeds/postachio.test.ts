import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { postachio } from './postachio.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.postach.io/feed.xml', { key: 'postachio:posts' }],
  ['http://alice.postach.io/feed.xml', { key: 'postachio:posts' }],
  ['https://alice.postach.io/feed', { key: 'postachio:posts' }],
  ['http://alice.postach.io/feed', { key: 'postachio:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.postach.io/feed', 'https://alice.postach.io/feed.xml'],
  ['http://alice.postach.io/feed', 'http://alice.postach.io/feed.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.postach.io/feed/', 'https://alice.postach.io/feed.xml'],
]

describe('postachio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(postachio, [value, expected], false)
    })

    it('should return undefined for a site page', () => {
      const value = 'https://alice.postach.io/'

      expect(postachio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.postach.io/post/some-post'

      expect(postachio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed path', () => {
      const value = 'https://alice.postach.io/rss'

      expect(postachio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.postach.io/feed.xml'

      expect(postachio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://postach.io/feed.xml'

      expect(postachio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.postach.io/feed.xml'

      expect(postachio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed.xml'

      expect(postachio.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a site', () => {
      const value = 'https://alice.postach.io/post/some-post'
      const expected = 'https://alice.postach.io/feed.xml'
      const pageFeeds = postachio.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://alice.postach.io/'
      const expected = 'http://alice.postach.io/feed.xml'
      const pageFeeds = postachio.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a site with its hint', () => {
      const value = 'https://alice.postach.io/'
      const expected: FeedEntry = {
        uri: 'https://alice.postach.io/feed.xml',
        hint: { key: 'postachio:posts' },
      }
      const pageFeeds = postachio.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed under feed.xml and under feed', () => {
      const value = 'https://alice.postach.io/'
      const expected: FeedSpellings = {
        uri: ['https://alice.postach.io/feed.xml', 'https://alice.postach.io/feed'],
        hint: { key: 'postachio:posts' },
      }
      const pageFeeds = postachio.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(postachio, [value, expected], false)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.postach.io/feed.xml'

      expect(postachio.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for the extensionless path on another host', () => {
      const value = 'https://example.com/feed'

      expect(postachio.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(postachio, [value, expected], true)
      })
    })
  })
})
