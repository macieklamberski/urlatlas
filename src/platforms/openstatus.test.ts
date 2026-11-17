import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { openstatus } from './openstatus.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://status.openstatus.dev/feed/rss', { key: 'openstatus:updates', format: 'rss' }],
  ['https://status.openstatus.dev/feed/atom', { key: 'openstatus:updates', format: 'atom' }],
]

describe('openstatus', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(openstatus.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
