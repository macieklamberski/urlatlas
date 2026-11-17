import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ivoox } from './ivoox.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.ivoox.com/en/feed_fl_281_1.xml', { key: 'ivoox:group' }],
  ['https://www.ivoox.com/en/itunes-feed_fp_2156902-_24062013_1.xml', { key: 'ivoox:playlist' }],
  ['https://feeds.ivoox.com/feed_fg_f1106_filtro_1.xml', { key: 'ivoox:podcast' }],
]

describe('ivoox', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(ivoox.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a feed under a code that names no locale', () => {
      const value = 'https://www.ivoox.com/xx/feed_fl_12345_1.xml'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a podcast feed under a slug and a locale as the feed host one', () => {
      const value = 'https://www.ivoox.com/es/podcast-historia_fg_f1234_filtro_1.xml'
      const expected = 'https://feeds.ivoox.com/feed_fg_f1234_filtro_1.xml'

      expect(getMainFeedUrl(value, [ivoox])).toBe(expected)
    })
  })
})
