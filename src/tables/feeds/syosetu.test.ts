import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { syosetu } from './syosetu.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://api.syosetu.com/writernovel/12345.Atom', { key: 'syosetu:author' }],
  ['https://api.syosetu.com/writer/12345.Atom', { key: 'syosetu:activity' }],
  ['https://api.syosetu.com/allnovel.Atom', { key: 'syosetu:all-novels' }],
]

const feedLeftAloneUrls = [
  'https://api.syosetu.com/writer/12345.Atom/',
  'https://api.syosetu.com/writer/12345.Atom/',
  'https://mypage.syosetu.com/12345/',
  'https://example.com/writernovel/12345.Atom',
]

describe('syosetu', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(syosetu, [value, expected], false)
    })

    it('should return undefined for a feed without the format suffix', () => {
      const value = 'https://api.syosetu.com/writernovel/12345'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed with another format suffix', () => {
      const value = 'https://api.syosetu.com/writernovel/12345.rss'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a writer page', () => {
      const value = 'https://mypage.syosetu.com/12345/'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://mypage.syosetu.com/writernovel/12345.Atom'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://syosetu.com/allnovel.Atom'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/writernovel/12345.Atom'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an author feed with letters in the writer id', () => {
      const value = 'https://api.syosetu.com/writernovel/x1234a.Atom'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an activity feed with letters in the writer id', () => {
      const value = 'https://api.syosetu.com/writer/x1234a.Atom'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an author feed with its format in lowercase', () => {
      const value = 'http://api.syosetu.com/writernovel/12345.atom'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the all-novels feed with its format in lowercase', () => {
      const value = 'http://api.syosetu.com/allnovel.atom'

      expect(syosetu.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the author feed of a writer', () => {
      const value = { writerId: '12345' }
      const expected = 'https://api.syosetu.com/writernovel/12345.Atom'

      expect(syosetu.getFeedUrl('author', { values: value })).toBe(expected)
    })

    it('should build the activity feed of a writer', () => {
      const value = { writerId: '12345' }
      const expected = 'https://api.syosetu.com/writer/12345.Atom'

      expect(syosetu.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should build the all novels feed', () => {
      const expected = 'https://api.syosetu.com/allnovel.Atom'

      expect(syosetu.getFeedUrl('all-novels')).toBe(expected)
    })

    it('should return undefined for the author feed of a writer id with letters', () => {
      const value = { writerId: 'x1234a' }

      expect(syosetu.getFeedUrl('author', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the author feed with its hint', () => {
      const value = { writerId: '12345' }
      const expected: FeedEntry = {
        uri: 'https://api.syosetu.com/writernovel/12345.Atom',
        hint: { key: 'syosetu:author' },
      }

      expect(syosetu.getFeedEntry('author', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write an author feed over http as its main URL', () => {
      const value = 'http://api.syosetu.com/writernovel/12345.Atom'
      const expected = 'http://api.syosetu.com/writernovel/12345.Atom'

      expect(syosetu.getMainFeedUrl(value)).toBe(expected)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(syosetu.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an author feed over http with letters in the writer id', () => {
      const value = 'http://api.syosetu.com/writernovel/x1234a.Atom'

      expect(syosetu.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
