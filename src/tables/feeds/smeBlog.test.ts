import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { smeBlog } from './smeBlog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://blog.sme.sk/rss', { key: 'sme-blog:site' }],
  ['https://blog.sme.sk/rss?vr=1', { key: 'sme-blog:site' }],
  ['http://blog.sme.sk/rss', { key: 'sme-blog:site' }],
  ['https://blog.sme.sk/alice/rss', { key: 'sme-blog:posts' }],
  ['http://blog.sme.sk/alice/rss', { key: 'sme-blog:posts' }],
  ['https://samuelsmrek.blog.sme.sk/rss', { key: 'sme-blog:posts' }],
  ['http://zambor.blog.sme.sk/rss', { key: 'sme-blog:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://blog.sme.sk/rss', 'http://blog.sme.sk/rss'],
  ['http://blog.sme.sk/alice/rss', 'http://blog.sme.sk/alice/rss'],
  ['https://samuelsmrek.blog.sme.sk/rss', 'https://blog.sme.sk/samuelsmrek/rss'],
  ['http://zambor.blog.sme.sk/rss', 'http://blog.sme.sk/zambor/rss'],
]

const feedLeftAloneUrls = ['https://blog.sme.sk/alice/rss/']

describe('smeBlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(smeBlog, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.sme.sk/alice'

      expect(smeBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://blog.sme.sk/'

      expect(smeBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post', () => {
      const value = 'https://blog.sme.sk/alice/politika/example-post'

      expect(smeBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a blog section', () => {
      const value = 'https://blog.sme.sk/alice/politika/rss'

      expect(smeBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host of sme.sk', () => {
      const value = 'https://www.sme.sk/rss'

      expect(smeBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(smeBlog.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the site feed', () => {
      const expected = 'https://blog.sme.sk/rss'

      expect(smeBlog.getFeedUrl('site')).toBe(expected)
    })

    it('should build the posts feed of a blog', () => {
      const value = { username: 'alice' }
      const expected = 'https://blog.sme.sk/alice/rss'

      expect(smeBlog.getFeedUrl('posts', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://blog.sme.sk/alice/rss',
        hint: { key: 'sme-blog:posts' },
      }

      expect(smeBlog.getFeedEntry('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(smeBlog.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(smeBlog, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://blog.sme.sk/alice'

      expect(smeBlog.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
