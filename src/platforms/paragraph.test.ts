import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
  ['http://paragraph.com/@alice/rss.xml', 'https://paragraph.com/@alice/rss.xml'],
  ['http://api.paragraph.com/blogs/rss/@alice', 'https://api.paragraph.com/blogs/rss/@alice'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.paragraph.com/api/blogs/rss/@alice', 'https://paragraph.com/@alice/rss.xml'],
  ['https://www.paragraph.com/@alice/rss.xml', 'https://paragraph.com/@alice/rss.xml'],
]

const feedLeftAloneUrls = ['https://api.paragraph.com/blogs/rss/@alice/']

const pageCases: Array<PageCase> = [
  ['https://paragraph.com/@example', 'blog', { username: 'example' }],
  ['https://paragraph.com/@blog', 'blog', { username: 'blog' }],
  ['https://paragraph.com/@optimism/some-post-slug', 'blog', { username: 'optimism' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.paragraph.com/@user', 'blog', { username: 'user' }],
]

const refusedPageValues: Array<string> = [
  'https://paragraph.com/',
  'https://example.com/@example',
  'https://example.com',
  'https://paragraph.com/about',
  'not-a-url',
]

describe('paragraph', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = paragraph.feeds.readUrl(value)

      expect(paragraph.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://paragraph.com/@alice'

      expect(paragraph.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://paragraph.com/@alice/some-post'

      expect(paragraph.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the linked feed path without the at sign', () => {
      const value = 'https://paragraph.com/alice/rss.xml'

      expect(paragraph.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the api feed path without the at sign', () => {
      const value = 'https://api.paragraph.com/blogs/rss/alice'

      expect(paragraph.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the linked feed path on the api host', () => {
      const value = 'https://api.paragraph.com/@alice/rss.xml'

      expect(paragraph.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the api feed path on another host', () => {
      const value = 'https://example.com/blogs/rss/@alice'

      expect(paragraph.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the linked feed path on another host', () => {
      const value = 'https://example.com/@alice/rss.xml'

      expect(paragraph.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(paragraph.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed a blog page links', () => {
      const value = { username: 'alice' }
      const expected = 'https://paragraph.com/@alice/rss.xml'

      expect(paragraph.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the blog feed without a username', () => {
      const value = {}

      expect(paragraph.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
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

      expect(paragraph.feeds.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [paragraph])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = paragraph.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [paragraph])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep the linked feed already on its main URL', () => {
      const value = 'https://paragraph.com/@alice/rss.xml'

      expect(getMainFeedUrl(value, [paragraph])).toBe(value)
    })

    it('should keep the api feed, which is no alias of the linked feed', () => {
      const value = 'https://api.paragraph.com/blogs/rss/@alice'

      expect(getMainFeedUrl(value, [paragraph])).toBe(value)
    })

    it('should return undefined for the linked feed path on another host', () => {
      const value = 'http://example.com/@alice/rss.xml'

      expect(getMainFeedUrl(value, [paragraph])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [paragraph])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = paragraph.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(paragraph.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = paragraph.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
