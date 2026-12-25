import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { ximalaya } from './ximalaya.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
  ['http://www.ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.ximalaya.com/album/12345.xml', 'http://www.ximalaya.com/album/12345.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://ximalaya.com/album/12345.xml', 'https://www.ximalaya.com/album/12345.xml'],
  ['http://ximalaya.com/album/12345.xml', 'http://www.ximalaya.com/album/12345.xml'],
]

describe('ximalaya', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ximalaya, [value, expected], false)
    })

    it('should return undefined for an album page', () => {
      const value = 'https://www.ximalaya.com/album/12345'

      expect(ximalaya.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a legacy album page', () => {
      const value = 'https://www.ximalaya.com/67890/album/12345'

      expect(ximalaya.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a user id', () => {
      const value = 'https://www.ximalaya.com/67890/album/12345.xml'

      expect(ximalaya.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path outside /album', () => {
      const value = 'https://www.ximalaya.com/track/12345.xml'

      expect(ximalaya.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/album/12345.xml'

      expect(ximalaya.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an album id that is not digits', () => {
      const value = 'https://www.ximalaya.com/album/abc.xml'

      expect(ximalaya.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(ximalaya, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of an album', () => {
      const value = { albumId: '12345' }
      const expected = 'https://www.ximalaya.com/album/12345.xml'

      expect(ximalaya.getFeedUrl('album', { values: value })).toBe(expected)
    })

    it('should return undefined for an album id that is not digits', () => {
      const value = { albumId: 'abc' }

      expect(ximalaya.getFeedUrl('album', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(ximalaya, [value, expected], false)
    })

    it('should keep a feed already on www over https', () => {
      const value = 'https://www.ximalaya.com/album/12345.xml'

      expect(ximalaya.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for an album page', () => {
      const value = 'http://ximalaya.com/album/12345'

      expect(ximalaya.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an album id that is not digits', () => {
      const value = 'http://ximalaya.com/album/abc.xml'

      expect(ximalaya.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(ximalaya, [value, expected], true)
      })
    })
  })
})
