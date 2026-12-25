import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { paragraph } from './paragraph.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://paragraph.com/@alice/rss.xml', { key: 'paragraph:blog' }],
  ['https://paragraph.com/@alice/feed', { key: 'paragraph:blog' }],
  ['https://paragraph.com/@alice/rss', { key: 'paragraph:blog' }],
  ['https://paragraph.com/api/blogs/rss/@alice', { key: 'paragraph:blog' }],
  ['https://paragraph.com/api/blogs/rss/%40alice', { key: 'paragraph:blog' }],
  ['https://api.paragraph.com/blogs/rss/@alice', { key: 'paragraph:blog' }],
  ['http://api.paragraph.com/blogs/rss/@alice', { key: 'paragraph:blog' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.paragraph.com/@alice/rss.xml', { key: 'paragraph:blog' }],
  ['https://www.paragraph.com/api/blogs/rss/@alice', { key: 'paragraph:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://paragraph.com/@alice/feed', 'https://paragraph.com/@alice/rss.xml'],
  ['https://paragraph.com/@alice/rss', 'https://paragraph.com/@alice/rss.xml'],
  ['https://paragraph.com/api/blogs/rss/@alice', 'https://paragraph.com/@alice/rss.xml'],
  ['http://paragraph.com/@alice/rss.xml', 'http://paragraph.com/@alice/rss.xml'],
  ['http://api.paragraph.com/blogs/rss/@alice', 'http://api.paragraph.com/blogs/rss/@alice'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.paragraph.com/api/blogs/rss/@alice', 'https://paragraph.com/@alice/rss.xml'],
  ['https://www.paragraph.com/@alice/rss.xml', 'https://paragraph.com/@alice/rss.xml'],
]

const feedLeftAloneUrls = ['https://api.paragraph.com/blogs/rss/@alice/']

describe('paragraph', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(paragraph, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://paragraph.com/@alice'

      expect(paragraph.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://paragraph.com/@alice/some-post'

      expect(paragraph.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the linked feed path without the at sign', () => {
      const value = 'https://paragraph.com/alice/rss.xml'

      expect(paragraph.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the api feed path without the at sign', () => {
      const value = 'https://api.paragraph.com/blogs/rss/alice'

      expect(paragraph.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the linked feed path on the api host', () => {
      const value = 'https://api.paragraph.com/@alice/rss.xml'

      expect(paragraph.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the api feed path on another host', () => {
      const value = 'https://example.com/blogs/rss/@alice'

      expect(paragraph.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the linked feed path on another host', () => {
      const value = 'https://example.com/@alice/rss.xml'

      expect(paragraph.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(paragraph, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed a blog page links', () => {
      const value = { username: 'alice' }
      const expected = 'https://paragraph.com/@alice/rss.xml'

      expect(paragraph.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the linked feed with the spellings that redirect to it', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: [
          'https://paragraph.com/@alice/rss.xml',
          'https://paragraph.com/@alice/feed',
          'https://paragraph.com/@alice/rss',
          'https://paragraph.com/api/blogs/rss/@alice',
        ],
        hint: { key: 'paragraph:blog' },
      }

      expect(paragraph.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(paragraph.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(paragraph, [value, expected], false)
    })

    it('should keep the api feed, which is no alias of the linked feed', () => {
      const value = 'https://api.paragraph.com/blogs/rss/@alice'

      expect(paragraph.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for the linked feed path on another host', () => {
      const value = 'http://example.com/@alice/rss.xml'

      expect(paragraph.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(paragraph, [value, expected], true)
      })
    })
  })
})
