import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { neocities } from './neocities.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://neocities.org/site/lazer-bunny.rss', { key: 'neocities:updates' }],
]

describe('neocities', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(neocities.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
