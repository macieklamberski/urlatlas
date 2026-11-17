import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { odysee } from './odysee.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://odysee.com/$/rss/@Odysee:8', { key: 'odysee:videos' }],
]

describe('odysee', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(odysee.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
