import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { blogspot } from './blogspot.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://example.blogspot.com/feeds/posts/default', { key: 'blogspot:posts', format: 'atom' }],
  ['https://example.blogspot.de/rss.xml', { key: 'blogspot:posts', format: 'rss' }],
  [
    'https://example.blogspot.com/feeds/comments/default',
    { key: 'blogspot:comments', format: 'atom' },
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/tech',
    { key: 'blogspot:label', format: 'atom' },
  ],
]

const mainUrlCases: Array<[string, string]> = [
  [
    'https://example.blogspot.de/feeds/posts/default',
    'https://example.blogspot.com/feeds/posts/default',
  ],
  ['https://example.blogspot.co.uk/atom.xml', 'https://example.blogspot.com/feeds/posts/default'],
  [
    'https://example.blogspot.com/rss.xml',
    'https://example.blogspot.com/feeds/posts/default?alt=rss',
  ],
  [
    'http://example.blogspot.com/feeds/posts/default',
    'https://example.blogspot.com/feeds/posts/default',
  ],
  [
    'https://www.example.blogspot.com/feeds/posts/default',
    'https://example.blogspot.com/feeds/posts/default',
  ],
  [
    'https://example.blogspot.com.br/feeds/posts/default?max-results=5',
    'https://example.blogspot.com/feeds/posts/default?max-results=5',
  ],
]

describe('blogspot', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(blogspot.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogspot.com/feeds/posts/default'

      expect(blogspot.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [blogspot])).toBe(expected)
    })

    it('should return undefined for a feed already on blogspot.com over https', () => {
      const value = 'https://example.blogspot.com/feeds/posts/default'

      expect(getMainFeedUrl(value, [blogspot])).toBeUndefined()
    })
  })
})
