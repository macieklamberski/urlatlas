import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { syosetu } from './syosetu.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://api.syosetu.com/writernovel/12345.Atom', { key: 'syosetu:author' }],
  ['https://api.syosetu.com/writer/12345.Atom', { key: 'syosetu:activity' }],
  ['https://api.syosetu.com/allnovel.Atom', { key: 'syosetu:all-novels' }],
]

const feedMainUrls = [
  'https://api.syosetu.com/writernovel/12345.Atom',
  'https://api.syosetu.com/writer/12345.Atom',
  'https://api.syosetu.com/allnovel.Atom',
]

const feedLeftAloneUrls = [
  'https://api.syosetu.com/writer/12345.Atom/',
  'https://api.syosetu.com/writer/12345.Atom/',
  'https://mypage.syosetu.com/12345/',
  'https://example.com/writernovel/12345.Atom',
]

const pageCases: Array<PageCase> = [
  ['https://mypage.syosetu.com/12345/', 'writer', { writerId: '12345' }],
  ['https://mypage.syosetu.com/1/', 'writer', { writerId: '1' }],
  ['https://mypage.syosetu.com/135790/', 'writer', { writerId: '135790' }],
]

const refusedPageValues: Array<string> = [
  'https://mypage.syosetu.com/372556abc/',
  'https://mypage.syosetu.com/',
  'https://example.com/12345/',
  'https://ncode.syosetu.com/n4830bu/',
  'https://example.com/',
  'not-a-url',
]

describe('syosetu', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = syosetu.feeds.readUrl(value)

      expect(syosetu.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a feed without the format suffix', () => {
      const value = 'https://api.syosetu.com/writernovel/12345'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed with another format suffix', () => {
      const value = 'https://api.syosetu.com/writernovel/12345.rss'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a writer page', () => {
      const value = 'https://mypage.syosetu.com/12345/'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://mypage.syosetu.com/writernovel/12345.Atom'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://syosetu.com/allnovel.Atom'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/writernovel/12345.Atom'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an author feed with letters in the writer id', () => {
      const value = 'https://api.syosetu.com/writernovel/x1234a.Atom'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an activity feed with letters in the writer id', () => {
      const value = 'https://api.syosetu.com/writer/x1234a.Atom'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an author feed with its format in lowercase', () => {
      const value = 'http://api.syosetu.com/writernovel/12345.atom'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the all-novels feed with its format in lowercase', () => {
      const value = 'http://api.syosetu.com/allnovel.atom'

      expect(syosetu.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the author feed of a writer', () => {
      const value = { writerId: '12345' }
      const expected = 'https://api.syosetu.com/writernovel/12345.Atom'

      expect(syosetu.feeds.getFeedUrl('author', { values: value })).toBe(expected)
    })

    it('should build the activity feed of a writer', () => {
      const value = { writerId: '12345' }
      const expected = 'https://api.syosetu.com/writer/12345.Atom'

      expect(syosetu.feeds.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should build the all novels feed', () => {
      const expected = 'https://api.syosetu.com/allnovel.Atom'

      expect(syosetu.feeds.getFeedUrl('all-novels')).toBe(expected)
    })

    it('should return undefined for the author feed of a writer id with letters', () => {
      const value = { writerId: 'x1234a' }

      expect(syosetu.feeds.getFeedUrl('author', { values: value })).toBeUndefined()
    })

    it('should return undefined for the author feed without a writer id', () => {
      const value = {}

      expect(syosetu.feeds.getFeedUrl('author', { values: value })).toBeUndefined()
    })

    it('should return undefined for the activity feed without a writer id', () => {
      const value = {}

      expect(syosetu.feeds.getFeedUrl('activity', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the author feed with its hint', () => {
      const value = { writerId: '12345' }
      const expected: FeedEntry = {
        uri: 'https://api.syosetu.com/writernovel/12345.Atom',
        hint: { key: 'syosetu:author' },
      }

      expect(syosetu.feeds.getFeedEntry('author', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write an author feed over http as its main URL', () => {
      const value = 'http://api.syosetu.com/writernovel/12345.Atom'
      const expected = 'https://api.syosetu.com/writernovel/12345.Atom'

      expect(getMainFeedUrl(value, [syosetu])).toBe(expected)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = syosetu.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [syosetu])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [syosetu])).toBeUndefined()
    })

    it('should return undefined for an author feed over http with letters in the writer id', () => {
      const value = 'http://api.syosetu.com/writernovel/x1234a.Atom'

      expect(getMainFeedUrl(value, [syosetu])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = syosetu.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(syosetu.pages.readUrl(value)).toBeUndefined()
    })
  })
})
