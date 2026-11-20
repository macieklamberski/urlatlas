import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ximalaya } from './ximalaya.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
  ['https://ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
  ['http://www.ximalaya.com/album/12345.xml', { key: 'ximalaya:album' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://ximalaya.com/album/12345.xml', 'https://www.ximalaya.com/album/12345.xml'],
  ['http://www.ximalaya.com/album/12345.xml', 'https://www.ximalaya.com/album/12345.xml'],
  ['http://ximalaya.com/album/12345.xml', 'https://www.ximalaya.com/album/12345.xml'],
]

describe('ximalaya', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(ximalaya.feeds.getFeedHint(value)).toEqual(expected)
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
  })

  describe('getFeedUrl', () => {
    it('should build the feed of an album', () => {
      const value = { albumId: '12345' }
      const expected = 'https://www.ximalaya.com/album/12345.xml'

      expect(ximalaya.feeds.getFeedUrl('album', value)).toBe(expected)
    })

    it('should return undefined without an album id', () => {
      const value = {}

      expect(ximalaya.feeds.getFeedUrl('album', value)).toBeUndefined()
    })

    it('should return undefined for an album id that is not digits', () => {
      const value = { albumId: 'abc' }

      expect(ximalaya.feeds.getFeedUrl('album', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [ximalaya])).toBe(expected)
    })

    it('should return undefined for a feed already on www over https', () => {
      const value = 'https://www.ximalaya.com/album/12345.xml'

      expect(getMainFeedUrl(value, [ximalaya])).toBeUndefined()
    })

    it('should return undefined for an album page', () => {
      const value = 'http://ximalaya.com/album/12345'

      expect(getMainFeedUrl(value, [ximalaya])).toBeUndefined()
    })

    it('should return undefined for an album id that is not digits', () => {
      const value = 'http://ximalaya.com/album/abc.xml'

      expect(getMainFeedUrl(value, [ximalaya])).toBeUndefined()
    })
  })
})
