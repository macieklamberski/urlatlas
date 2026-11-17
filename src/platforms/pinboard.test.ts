import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { pinboard } from './pinboard.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://feeds.pinboard.in/rss/u:pinboard/', { key: 'pinboard:bookmarks' }],
  [
    'https://feeds.pinboard.in/rss/secret:0123456789abcdef/u:pinboard/network/',
    { key: 'pinboard:network' },
  ],
  ['https://feeds.pinboard.in/rss/popular/', { key: 'pinboard:popular' }],
  [
    'https://feeds.pinboard.in/rss/secret:0123456789abcdef/u:pinboard/',
    { key: 'pinboard:private-bookmarks' },
  ],
  [
    'https://feeds.pinboard.in/rss/secret:0123456789abcdef/u:pinboard/t:llm/',
    { key: 'pinboard:private-tag' },
  ],
  ['https://feeds.pinboard.in/rss/recent/', { key: 'pinboard:recent' }],
  ['https://feeds.pinboard.in/rss/u:friedelitis/from:twitter', { key: 'pinboard:source' }],
  [
    'https://feeds.pinboard.in/rss/secret:0123456789abcdef/u:pinboard/starred/',
    { key: 'pinboard:starred' },
  ],
  ['https://feeds.pinboard.in/rss/u:mshook/t:llm/', { key: 'pinboard:user-tag' }],
]

describe('pinboard', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(pinboard.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
