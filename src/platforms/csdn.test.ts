import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { csdn } from './csdn.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://rss.csdn.net/csdnnews/rss/map', { key: 'csdn:blog' }],
]

describe('csdn', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(csdn.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
