import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { qiita } from './qiita.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://qiita.com/alice/feed', { key: 'qiita:posts' }],
  ['https://qiita.com/alice/feed.atom', { key: 'qiita:posts' }],
  ['https://qiita.com/tags/iac/feed', { key: 'qiita:tag' }],
  ['https://qiita.com/tags/cloudformation/feed.atom', { key: 'qiita:tag' }],
  ['https://qiita.com/tags/green%E9%96%A2%E6%95%B0/feed', { key: 'qiita:tag' }],
  ['https://qiita.com/organizations/example/activities.atom', { key: 'qiita:organization' }],
  ['https://qiita.com/popular-items/feed', { key: 'qiita:popular' }],
  ['https://qiita.com/popular-items/feed.atom', { key: 'qiita:popular' }],
  ['https://qiita.com/official-columns/feed/', { key: 'qiita:zine', format: 'rss' }],
  ['https://qiita.com/official-columns/feed/atom/', { key: 'qiita:zine', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.qiita.com/alice/feed', { key: 'qiita:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://qiita.com/alice/feed.atom', 'https://qiita.com/alice/feed'],
  ['https://qiita.com/tags/cloudformation/feed.atom', 'https://qiita.com/tags/cloudformation/feed'],
  ['https://qiita.com/popular-items/feed.atom', 'https://qiita.com/popular-items/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.qiita.com/alice/feed', 'http://qiita.com/alice/feed'],
  [
    'http://www.qiita.com/official-columns/feed/atom/',
    'http://qiita.com/official-columns/feed/atom/',
  ],
]

describe('qiita', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(qiita, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://qiita.com/alice'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://qiita.com/tags/iac'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an organization page', () => {
      const value = 'https://qiita.com/organizations/example'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an article page', () => {
      const value = 'https://qiita.com/alice/items/0123456789abcdef0123'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an organization feed without the extension', () => {
      const value = 'https://qiita.com/organizations/example/activities'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed with another extension', () => {
      const value = 'https://qiita.com/alice/feed.rss'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on a subdomain', () => {
      const value = 'https://blog.qiita.com/alice/feed'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on another host', () => {
      const value = 'https://example.com/alice/feed'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed with its route in another letter case', () => {
      const value = 'https://qiita.com/Tags/iac/Feed'

      expect(qiita.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(qiita, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Qiita Zine RSS feed', () => {
      const value = {}
      const expected = 'https://qiita.com/official-columns/feed/'

      expect(qiita.getFeedUrl('zine', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Qiita Zine Atom feed', () => {
      const value = {}
      const expected = 'https://qiita.com/official-columns/feed/atom/'

      expect(qiita.getFeedUrl('zine', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the popular items feed', () => {
      const expected = 'https://qiita.com/popular-items/feed'

      expect(qiita.getFeedUrl('popular')).toBe(expected)
    })

    it('should build the feed of an organization', () => {
      const value = { organization: 'example' }
      const expected = 'https://qiita.com/organizations/example/activities.atom'

      expect(qiita.getFeedUrl('organization', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'iac' }
      const expected = 'https://qiita.com/tags/iac/feed'

      expect(qiita.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the posts feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://qiita.com/alice/feed'

      expect(qiita.getFeedUrl('posts', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the popular items feed with and without the extension', () => {
      const expected: FeedSpellings = {
        uri: ['https://qiita.com/popular-items/feed', 'https://qiita.com/popular-items/feed.atom'],
        hint: { key: 'qiita:popular' },
      }

      expect(qiita.getFeedSpellings('popular')).toEqual(expected)
    })

    it('should return the tag feed with and without the extension', () => {
      const value = { tag: 'iac' }
      const expected: FeedSpellings = {
        uri: ['https://qiita.com/tags/iac/feed', 'https://qiita.com/tags/iac/feed.atom'],
        hint: { key: 'qiita:tag' },
      }

      expect(qiita.getFeedSpellings('tag', { values: value })).toEqual(expected)
    })

    it('should return the posts feed with and without the extension', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://qiita.com/alice/feed', 'https://qiita.com/alice/feed.atom'],
        hint: { key: 'qiita:posts' },
      }

      expect(qiita.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(qiita, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://qiita.com/alice'

      expect(qiita.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on another host', () => {
      const value = 'https://example.com/alice/feed.atom'

      expect(qiita.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(qiita, [value, expected], true)
      })
    })
  })
})
