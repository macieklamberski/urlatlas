import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { bitchute } from './bitchute.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://api.bitchute.com/feeds/rss/channel/bcsupport/', { key: 'bitchute:channel' }],
]

describe('bitchute', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(bitchute.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
