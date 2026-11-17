import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { velog } from './velog.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://v2.velog.io/rss/velopert', { key: 'velog:posts' }],
  ['https://v2.velog.io/rss', { key: 'velog:trending' }],
]

describe('velog', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(velog.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
