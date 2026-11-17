import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { bubblelife } from './bubblelife.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://denver.bubblelife.com/rss?c=35828711', { key: 'bubblelife:library' }],
  ['https://plano.bubblelife.com/rss?c=35600714,nofriends', { key: 'bubblelife:news-alerts' }],
  ['https://grandprairie.bubblelife.com/rss?c=35671234&t=357400', { key: 'bubblelife:topic' }],
]

describe('bubblelife', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(bubblelife.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an id with another suffix', () => {
      const value = 'https://example.bubblelife.com/rss?c=12345,friends'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })
  })
})
