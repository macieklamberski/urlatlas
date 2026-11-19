import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl, getMainSiteUrl } from '../utils/feeds.js'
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
  [
    'https://example.blogspot.com/feeds/posts/default?v=2',
    'https://example.blogspot.com/feeds/posts/default',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default?alt=atom&redirect=false',
    'https://example.blogspot.com/feeds/posts/default?redirect=false',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default?alt=rss&v=2',
    'https://example.blogspot.com/feeds/posts/default?alt=rss',
  ],
  [
    'https://example.blogspot.com/rss.xml?alt=json',
    'https://example.blogspot.com/feeds/posts/default?alt=rss',
  ],
  [
    'http://example.blogspot.com/feeds/posts/default?alt=atom&alt=rss',
    'https://example.blogspot.com/feeds/posts/default?alt=rss',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default?category=tech&v=2',
    'https://example.blogspot.com/feeds/posts/default?category=tech',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default?path=/2020/01/post.html&v=2',
    'https://example.blogspot.com/feeds/posts/default?path=/2020/01/post.html',
  ],
  [
    'https://example.blogspot.com/feeds/posts/full',
    'https://example.blogspot.com/feeds/posts/default',
  ],
  [
    'https://example.blogspot.com/feeds/posts/full?alt=rss',
    'https://example.blogspot.com/feeds/posts/default?alt=rss',
  ],
  [
    'https://example.blogspot.com/feeds/comments/full',
    'https://example.blogspot.com/feeds/comments/default',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default?alt=rss&m=1',
    'https://example.blogspot.com/feeds/posts/default?alt=rss',
  ],
  [
    'http://example.blogspot.com/feeds/posts/default?start-index=10&alt=rss&max-results=5',
    'https://example.blogspot.com/feeds/posts/default?alt=rss&max-results=5&start-index=10',
  ],
  [
    'https://example.blogspot.in/feeds/posts/default/-/tech',
    'https://example.blogspot.com/feeds/posts/default/-/tech',
  ],
  [
    'https://example.blogspot.com/feeds/123456/comments/default?v=2',
    'https://example.blogspot.com/feeds/123456/comments/default',
  ],
]

describe('blogspot', () => {
  describe('getFeedHint', () => {
    it('should return undefined for an alt no row lists on a path that names the RSS feed', () => {
      const value = 'https://example.blogspot.com/rss.xml?alt=rss2'

      expect(blogspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(blogspot.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogspot.com/feeds/posts/default'

      expect(blogspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an alt name followed by +', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?alt+=atom'

      expect(blogspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the atom hint for a default alt under an escaped name', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?%61lt=atom'
      const expected: FeedHint = { key: 'blogspot:posts', format: 'atom' }

      expect(blogspot.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the atom hint for a default alt with an escaped value', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?alt=%61tom'
      const expected: FeedHint = { key: 'blogspot:posts', format: 'atom' }

      expect(blogspot.feeds.getFeedHint(value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an escaped alt=rss on a path that names the Atom feed', () => {
      const value = 'https://example.blogspot.com/atom.xml?%61lt=rss'

      expect(getMainFeedUrl(value, [blogspot])).toBeUndefined()
    })

    it('should return undefined for an alt name followed by +', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?alt+=atom'

      expect(getMainFeedUrl(value, [blogspot])).toBeUndefined()
    })

    it('should drop a default alt under an escaped name', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?%61lt=atom'
      const expected = 'https://example.blogspot.com/feeds/posts/default'

      expect(getMainFeedUrl(value, [blogspot])).toBe(expected)
    })

    it('should drop a default alt with an escaped value', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?alt=%61tom'
      const expected = 'https://example.blogspot.com/feeds/posts/default'

      expect(getMainFeedUrl(value, [blogspot])).toBe(expected)
    })

    it('should keep the empty pair of a URL without a default alt', () => {
      const value = 'https://example.blogspot.com/feeds/posts/default?alt=rss&'

      expect(getMainFeedUrl(value, [blogspot])).toBeUndefined()
    })

    it('should return undefined for an alt name split by a tab', () => {
      const value = 'https://example.blogspot.com/atom.xml?al\tt=rss'

      expect(getMainFeedUrl(value, [blogspot])).toBeUndefined()
    })

    it('should return undefined for alt=rss on a path that names the Atom feed', () => {
      const value = 'https://example.blogspot.com/atom.xml?alt=rss'

      expect(getMainFeedUrl(value, [blogspot])).toBeUndefined()
    })

    it('should return undefined for an alias with a port and a default alt', () => {
      const value = 'http://example.blogspot.de:8080/feeds/posts/default?alt=atom'

      expect(getMainFeedUrl(value, [blogspot])).toBeUndefined()
    })

    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [blogspot])).toBe(expected)
    })

    it('should return undefined for a feed already on blogspot.com over https', () => {
      const value = 'https://example.blogspot.com/feeds/posts/default'

      expect(getMainFeedUrl(value, [blogspot])).toBeUndefined()
    })
  })

  describe('getMainSiteUrl', () => {
    it('should keep an empty query of a page as written', () => {
      const value = 'http://example.blogspot.de/2020/01/post.html?'
      const expected = 'https://example.blogspot.com/2020/01/post.html?'

      expect(getMainSiteUrl(value, [blogspot])).toBe(expected)
    })

    it('should return undefined for a page with credentials in its URL', () => {
      const value = 'http://alice:secret@example.blogspot.de/2020/01/post.html'

      expect(getMainSiteUrl(value, [blogspot])).toBeUndefined()
    })

    it('should drop www in front of a blog name on a page that is no feed', () => {
      const value = 'https://www.example.blogspot.com'
      const expected = 'https://example.blogspot.com/'

      expect(getMainSiteUrl(value, [blogspot])).toBe(expected)
    })

    it('should write a page on a country domain under http on blogspot.com over https', () => {
      const value = 'http://example.blogspot.de/2020/01/post.html?m=1#comments'
      const expected = 'https://example.blogspot.com/2020/01/post.html?m=1#comments'

      expect(getMainSiteUrl(value, [blogspot])).toBe(expected)
    })

    it('should return undefined for a page already on its main host', () => {
      const value = 'https://example.blogspot.com/2020/01/post.html'

      expect(getMainSiteUrl(value, [blogspot])).toBeUndefined()
    })

    it('should return undefined for a nested host', () => {
      const value = 'https://help.example.blogspot.com/'

      expect(getMainSiteUrl(value, [blogspot])).toBeUndefined()
    })
  })
})
