import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase } from './cases.js'
import { feedburner } from './feedburner.js'

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feeds2.feedburner.com/example', 'https://feeds.feedburner.com/example'],
  [
    'https://feeds.feedburner.com/example?format=rss&utm_source=test',
    'https://feeds.feedburner.com/example',
  ],
  ['https://feedproxy.google.com/example', 'https://feeds.feedburner.com/example'],
  ['http://feeds2.feedburner.com/example', 'http://feeds.feedburner.com/example'],
  [
    'https://feedproxy.google.com/~r/ExampleBlog/~3/abc123XYZ',
    'https://feeds.feedburner.com/~r/ExampleBlog/~3/abc123XYZ',
  ],
]

describe('feedburner', () => {
  describe('getFeedHint', () => {
    it('should return the hint of a feed', () => {
      const value = 'https://feeds.feedburner.com/example'
      const expected: FeedHint = { key: 'feedburner:feed' }

      expect(feedburner.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a click-through link', () => {
      const value = 'https://feedproxy.google.com/~r/ExampleBlog/~3/abc123XYZ'

      expect(feedburner.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the FeedBurner site', () => {
      const value = 'https://www.feedburner.com/example'

      expect(feedburner.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = feedburner.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [feedburner])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a feed on feeds.feedburner.com under http', () => {
      const value = 'http://feeds.feedburner.com/example'

      expect(getMainFeedUrl(value, [feedburner])).toBe(value)
    })
  })
})
