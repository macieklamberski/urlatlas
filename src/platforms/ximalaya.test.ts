import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { ximalaya } from './ximalaya.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
  ['http://www.ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.ximalaya.com/album/12345.xml', 'https://www.ximalaya.com/album/12345.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://ximalaya.com/album/12345.xml', 'https://www.ximalaya.com/album/12345.xml'],
  ['http://ximalaya.com/album/12345.xml', 'https://www.ximalaya.com/album/12345.xml'],
]

const pageCases: Array<PageCase> = [
  ['https://www.ximalaya.com/album/12345', 'album', { albumId: '12345' }],
  ['https://www.ximalaya.com/123/album/12345', 'album', { userId: '123', albumId: '12345' }],
  ['https://www.ximalaya.com/album/1', 'album', { albumId: '1' }],
  ['https://www.ximalaya.com/album/203355', 'album', { albumId: '203355' }],
  ['https://www.ximalaya.com/album/203355/track/12345', 'album', { albumId: '203355' }],
  [
    'https://www.ximalaya.com/61425525/album/6912905',
    'album',
    { userId: '61425525', albumId: '6912905' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://ximalaya.com/album/203355', 'album', { albumId: '203355' }],
]

const refusedPageValues: Array<string> = [
  'https://www.ximalaya.com/album/203355abc',
  'https://www.ximalaya.com/',
  'https://example.com/album/12345',
  'https://example.com',
  'https://example.com/',
  'https://www.ximalaya.com/category/1',
  'https://www.ximalaya.com/album/abc',
  'not-a-url',
]

describe('ximalaya', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = ximalaya.feeds.readUrl(value)

      expect(ximalaya.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an album page', () => {
      const value = 'https://www.ximalaya.com/album/12345'

      expect(ximalaya.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a legacy album page', () => {
      const value = 'https://www.ximalaya.com/67890/album/12345'

      expect(ximalaya.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a user id', () => {
      const value = 'https://www.ximalaya.com/67890/album/12345.xml'

      expect(ximalaya.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path outside /album', () => {
      const value = 'https://www.ximalaya.com/track/12345.xml'

      expect(ximalaya.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/album/12345.xml'

      expect(ximalaya.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an album id that is not digits', () => {
      const value = 'https://www.ximalaya.com/album/abc.xml'

      expect(ximalaya.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(ximalaya.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of an album', () => {
      const value = { albumId: '12345' }
      const expected = 'https://www.ximalaya.com/album/12345.xml'

      expect(ximalaya.feeds.getFeedUrl('album', { values: value })).toBe(expected)
    })

    it('should return undefined without an album id', () => {
      const value = {}

      expect(ximalaya.feeds.getFeedUrl('album', { values: value })).toBeUndefined()
    })

    it('should return undefined for an album id that is not digits', () => {
      const value = { albumId: 'abc' }

      expect(ximalaya.feeds.getFeedUrl('album', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = ximalaya.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [ximalaya])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a feed already on www over https', () => {
      const value = 'https://www.ximalaya.com/album/12345.xml'

      expect(getMainFeedUrl(value, [ximalaya])).toBe(value)
    })

    it('should return undefined for an album page', () => {
      const value = 'http://ximalaya.com/album/12345'

      expect(getMainFeedUrl(value, [ximalaya])).toBeUndefined()
    })

    it('should return undefined for an album id that is not digits', () => {
      const value = 'http://ximalaya.com/album/abc.xml'

      expect(getMainFeedUrl(value, [ximalaya])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [ximalaya])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.ximalaya.com/Album/203355'
      const expected = 'album'
      const page = ximalaya.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = ximalaya.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(ximalaya.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = ximalaya.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
