import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { cratesIo } from './cratesIo.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://static.crates.io/rss/crates.xml', { key: 'crates-io:new-crates' }],
  ['https://static.crates.io/rss/crates/serde.xml', { key: 'crates-io:releases' }],
  ['https://static.crates.io/rss/updates.xml', { key: 'crates-io:updates' }],
]

describe('cratesIo', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(cratesIo.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
