import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { blogger } from './blogger.js'

const mainUrlCases: Array<[string, string]> = [
  [
    'https://blogger.com/feeds/123/posts/default',
    'https://www.blogger.com/feeds/123/posts/default',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default',
    'https://www.blogger.com/feeds/123/posts/default',
  ],
  [
    'https://beta.blogger.com/feeds/123/456/comments/default',
    'https://www.blogger.com/feeds/123/456/comments/default',
  ],
]

describe('blogger', () => {
  describe('getFeedHint', () => {
    it('should return the hint of a feed under a blog id', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default'
      const expected: FeedHint = { key: 'blogger:feed', format: 'atom' }

      expect(blogger.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a page of the site', () => {
      const value = 'https://www.blogger.com/about'

      expect(blogger.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [blogger])).toBe(expected)
    })
  })
})
