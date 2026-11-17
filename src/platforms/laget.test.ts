import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { laget } from './laget.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.laget.se/89ers/Home/NewsRss', { key: 'laget:news' }],
]

describe('laget', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(laget.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the news feed at the root of the host', () => {
      const value = 'https://www.laget.se/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })
  })
})
