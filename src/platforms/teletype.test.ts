import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { teletype } from './teletype.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://teletype.in/rss/bob', { key: 'teletype:posts', format: 'rss' }],
  ['https://teletype.in/atom/bob', { key: 'teletype:posts', format: 'atom' }],
  ['http://teletype.in/rss/bob', { key: 'teletype:posts', format: 'rss' }],
  [
    'https://teletype.in/rss/%D0%B0%D0%BB%D0%B8%D1%81%D0%B0',
    { key: 'teletype:posts', format: 'rss' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://teletype.in/rss/bob', 'https://teletype.in/rss/bob'],
  ['http://teletype.in/atom/bob', 'https://teletype.in/atom/bob'],
]

const feedMainUrls = ['https://teletype.in/rss/bob', 'https://teletype.in/atom/bob']

const feedLeftAloneUrls = [
  'https://teletype.in/atom/bob/',
  'https://teletype.in/atom/bob/',
  'https://teletype.in/@bob',
  'https://example.com/rss/bob',
]

const pageCases: Array<PageCase> = [
  ['https://teletype.in/@alice', 'blog', { username: 'alice' }],
  ['https://teletype.in/@alice/BJiAh0PhG', 'blog', { username: 'alice' }],
  ['https://teletype.in/@%D0%B0%D0%BB%D0%B8%D1%81%D0%B0', 'blog', { username: 'алиса' }],
  ['https://teletype.in/@%E0%A4%A', 'blog', { username: '%E0%A4%A' }],
]

const refusedPageValues: Array<string> = [
  'https://teletype.in/',
  'https://teletype.in/about',
  'https://teletype.in/rss/alice',
  'https://teletype.in/@',
  'https://journal.teletype.in/',
  'https://example.com/@alice',
  'not-a-url',
]

describe('teletype', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = teletype.feeds.readUrl(value)

      expect(teletype.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://teletype.in/@bob'

      expect(teletype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a username', () => {
      const value = 'https://teletype.in/rss/'

      expect(teletype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a blog feed', () => {
      const value = 'https://teletype.in/rss/bob/posts'

      expect(teletype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username outside /rss and /atom', () => {
      const value = 'https://teletype.in/feed/bob'

      expect(teletype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss/bob'

      expect(teletype.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a blog', () => {
      const value = { username: 'bob' }
      const expected = 'https://teletype.in/rss/bob'

      expect(teletype.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a blog', () => {
      const value = { username: 'bob' }
      const expected = 'https://teletype.in/atom/bob'

      expect(teletype.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode a non-ASCII username', () => {
      const value = { username: 'алиса' }
      const expected = 'https://teletype.in/rss/%D0%B0%D0%BB%D0%B8%D1%81%D0%B0'

      expect(teletype.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(teletype.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom posts feed with its format in the hint', () => {
      const value = { username: 'bob' }
      const expected: FeedEntry = {
        uri: 'https://teletype.in/atom/bob',
        hint: {
          key: 'teletype:posts',
          format: 'atom',
        },
      }

      expect(teletype.feeds.getFeedEntry('posts', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = teletype.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [teletype])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = teletype.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [teletype])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [teletype])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = teletype.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(teletype.pages.readUrl(value)).toBeUndefined()
    })
  })
})
