import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { dailymotion } from './dailymotion.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.dailymotion.com/rss/channel/news', { key: 'dailymotion:channel' }],
  ['https://www.dailymotion.com/rss/group/128992/1', { key: 'dailymotion:group' }],
  ['https://www.dailymotion.com/rss/playlist/x5e4h5', { key: 'dailymotion:playlist' }],
  ['https://www.dailymotion.com/rss/search/news', { key: 'dailymotion:search' }],
  ['https://www.dailymotion.com/rss/trending', { key: 'dailymotion:trending' }],
  ['https://www.dailymotion.com/rss/Euronews-en', { key: 'dailymotion:videos' }],
]

describe('dailymotion', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a search feed under a code that names no language', () => {
      const value = 'https://www.dailymotion.com/rss/relevance/lang/xx/search/cats/0'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write the legacy user feed as the videos feed', () => {
      const value = 'https://www.dailymotion.com/rss/user/Euronews-en'
      const expected = 'https://www.dailymotion.com/rss/Euronews-en'

      expect(getMainFeedUrl(value, [dailymotion])).toBe(expected)
    })

    it('should return undefined for the videos feed itself', () => {
      const value = 'https://www.dailymotion.com/rss/Euronews-en'

      expect(getMainFeedUrl(value, [dailymotion])).toBeUndefined()
    })
  })
})
