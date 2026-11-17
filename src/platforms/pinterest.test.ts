import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { pinterest } from './pinterest.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.pinterest.com/nasa/hubble-space-telescope.rss', { key: 'pinterest:board' }],
  ['https://www.pinterest.com/pinterest/feed.rss', { key: 'pinterest:pins' }],
]

describe('pinterest', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(pinterest.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a feed on a subdomain that is no country label', () => {
      const value = 'https://help.pinterest.com/alice/feed.rss'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })
  })
})
