import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { canpan } from './canpan.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://blog.canpan.info/alice/index2_0.xml', { key: 'canpan:posts', format: 'rss' }],
  ['https://blog.canpan.info/alice/index1_0.rdf', { key: 'canpan:posts', format: 'rdf' }],
  ['http://blog.canpan.info/alice_example/index2_0.xml', { key: 'canpan:posts', format: 'rss' }],
  ['http://blog.canpan.info/alice-example/index1_0.rdf', { key: 'canpan:posts', format: 'rdf' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://blog.canpan.info/alice_example/index2_0.xml',
    'https://blog.canpan.info/alice_example/index2_0.xml',
  ],
  [
    'http://blog.canpan.info/alice-example/index1_0.rdf',
    'https://blog.canpan.info/alice-example/index1_0.rdf',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://blog.canpan.info/alice/', 'blog', { blog: 'alice' }],
  ['https://blog.canpan.info/alice/archive/573', 'blog', { blog: 'alice' }],
  ['https://blog.canpan.info/Alice_Blog/', 'blog', { blog: 'Alice_Blog' }],
  ['http://blog.canpan.info/alice/', 'blog', { blog: 'alice' }],
  ['https://blog.canpan.info/Alice/', 'blog', { blog: 'Alice' }],
]

const refusedPageValues: Array<string> = [
  'https://blog.canpan.info/',
  'https://fields.canpan.info/alice/',
  'https://example.com/alice/',
  'not-a-url',
]

describe('canpan', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = canpan.feeds.readUrl(value)

      expect(canpan.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.canpan.info/alice/'

      expect(canpan.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an entry page', () => {
      const value = 'https://blog.canpan.info/alice/archive/573'

      expect(canpan.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file of a blog', () => {
      const value = 'https://blog.canpan.info/alice/index.xml'

      expect(canpan.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file outside a blog', () => {
      const value = 'https://blog.canpan.info/index2_0.xml'

      expect(canpan.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another canpan host', () => {
      const value = 'https://fields.canpan.info/rss/topic_all.rdf'

      expect(canpan.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed path on another canpan host', () => {
      const value = 'https://fields.canpan.info/alice/index2_0.xml'

      expect(canpan.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed path on another host', () => {
      const value = 'https://example.com/alice/index2_0.xml'

      expect(canpan.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS 2.0 feed of a blog', () => {
      const value = { blog: 'alice' }
      const expected = 'https://blog.canpan.info/alice/index2_0.xml'

      expect(canpan.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RDF feed of a blog', () => {
      const value = { blog: 'alice' }
      const expected = 'https://blog.canpan.info/alice/index1_0.rdf'

      expect(canpan.feeds.getFeedUrl('posts', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should encode a slash in the blog name', () => {
      const value = { blog: 'alice/bob' }
      const expected = 'https://blog.canpan.info/alice%2Fbob/index2_0.xml'

      expect(canpan.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a blog', () => {
      const value = {}

      expect(canpan.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS 2.0 feed with its format', () => {
      const value = { blog: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://blog.canpan.info/alice/index2_0.xml',
        hint: { key: 'canpan:posts', format: 'rss' },
      }

      expect(canpan.feeds.getFeedEntry('posts', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the RDF feed with its format', () => {
      const value = { blog: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://blog.canpan.info/alice/index1_0.rdf',
        hint: { key: 'canpan:posts', format: 'rdf' },
      }

      expect(canpan.feeds.getFeedEntry('posts', { values: value, format: 'rdf' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = canpan.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [canpan])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep an RSS 2.0 feed already on its main URL', () => {
      const value = 'https://blog.canpan.info/alice/index2_0.xml'

      expect(getMainFeedUrl(value, [canpan])).toBe(value)
    })

    it('should keep an RDF feed already on its main URL', () => {
      const value = 'https://blog.canpan.info/alice/index1_0.rdf'

      expect(getMainFeedUrl(value, [canpan])).toBe(value)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.canpan.info/alice/'

      expect(getMainFeedUrl(value, [canpan])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = canpan.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(canpan.pages.readUrl(value)).toBeUndefined()
    })
  })
})
