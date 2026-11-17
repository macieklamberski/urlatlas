import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { chambermaster } from './chambermaster.js'

const claimedCases: Array<[string, FeedHint]> = [
  [
    'https://sanrafaelaurora.preview.gochambermaster.com/Feed/rss/FeaturedEvents.rss',
    { key: 'chambermaster:featured-events' },
  ],
  [
    'https://sanrafaelaurora.preview.gochambermaster.com/Feed/rss/NewMembers.rss',
    { key: 'chambermaster:new-members' },
  ],
  [
    'https://bigfork.chambermaster.com/store/newproducts/rss',
    { key: 'chambermaster:new-products' },
  ],
  [
    'https://sanrafaelaurora.preview.gochambermaster.com/Feed/rss/UpcomingEvents.rss',
    { key: 'chambermaster:upcoming-events' },
  ],
]

describe('chambermaster', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
