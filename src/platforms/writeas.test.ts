import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { writeas } from './writeas.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://write.as/quietquill/feed/', { key: 'writeas:blog' }],
  ['http://write.as/quietquill/feed/', { key: 'writeas:blog' }],
  ['https://write.as/carol/tag:mindset/feed/', { key: 'writeas:tag' }],
  ['https://write.as/bob/tag:s%C3%B6dermalm/feed/', { key: 'writeas:tag' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.write.as/quietquill/feed/', { key: 'writeas:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://write.as/quietquill/feed/', 'https://write.as/quietquill/feed/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.write.as/quietquill/feed/', 'https://write.as/quietquill/feed/'],
]

const feedMainUrls = [
  'https://write.as/quietquill/feed/',
  'https://write.as/carol/tag:mindset/feed/',
]

const feedLeftAloneUrls = [
  'https://write.as/quietquill/feed',
  'https://write.as/quietquill/feed',
  'https://write.as/quietquill',
  'https://example.com/quietquill/feed/',
]

const pageCases: Array<PageCase> = [
  ['https://write.as/alice/tag:writing', 'tag', { username: 'alice', tag: 'writing' }],
  ['https://write.as/alice', 'blog', { username: 'alice' }],
  ['https://write.as/alice/some-post-slug', 'blog', { username: 'alice' }],
  ['https://write.as/alice/tag:reading', 'tag', { username: 'alice', tag: 'reading' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.write.as/user', 'blog', { username: 'user' }],
  ['https://write.as/alice/Tag:reading', 'tag', { username: 'alice', tag: 'reading' }],
]

const refusedPageValues: Array<string> = [
  'https://write.as/',
  'https://write.as/robots.txt',
  'https://example.com/alice',
  'https://write.as',
  'https://example.com',
  'https://example.com/',
  'not-a-url',
]

describe('writeas', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = writeas.feeds.readUrl(value)

      expect(writeas.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://write.as/quietquill'

      expect(writeas.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://write.as/carol/tag:mindset'

      expect(writeas.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a post', () => {
      const value = 'https://write.as/quietquill/a-quiet-morning/feed/'

      expect(writeas.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'https://write.as/robots.txt/feed/'

      expect(writeas.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed under a file in place of the username', () => {
      const value = 'https://write.as/robots.txt/tag:mindset/feed/'

      expect(writeas.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path with no blog above it', () => {
      const value = 'https://write.as/feed/'

      expect(writeas.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/quietquill/feed/'

      expect(writeas.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(writeas.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a blog', () => {
      const value = { username: 'quietquill' }
      const expected = 'https://write.as/quietquill/feed/'

      expect(writeas.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = {
        username: 'carol',
        tag: 'mindset',
      }
      const expected = 'https://write.as/carol/tag:mindset/feed/'

      expect(writeas.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII tag', () => {
      const value = {
        username: 'bob',
        tag: 'södermalm',
      }
      const expected = 'https://write.as/bob/tag:s%C3%B6dermalm/feed/'

      expect(writeas.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = {
        username: 'bob',
        tag: 'slow living',
      }
      const expected = 'https://write.as/bob/tag:slow%20living/feed/'

      expect(writeas.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = { username: 'carol' }

      expect(writeas.feeds.getFeedUrl('tag', { values: value })).toBeUndefined()
    })

    it('should return undefined for the blog feed of a file in place of the username', () => {
      const value = { username: 'robots.txt' }

      expect(writeas.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })

    it('should return undefined for the blog feed without a username', () => {
      const value = {}

      expect(writeas.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = writeas.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [writeas])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = writeas.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [writeas])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [writeas])).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'http://www.write.as/robots.txt/feed/'

      expect(getMainFeedUrl(value, [writeas])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [writeas])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://write.as/alice/Tag:reading'
      const page = writeas.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = writeas.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(writeas.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = writeas.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
