import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedFormat, FeedHint } from '../../types.js'
import { blogspot } from './blogspot.js'

const feedClaimCases: Array<FeedClaimCase> = [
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
  [
    'https://example.blogspot.com/feeds/posts/default?alt=rss',
    { key: 'blogspot:posts', format: 'rss' },
  ],
  ['https://example.blogspot.com/feeds/posts/full', { key: 'blogspot:posts', format: 'atom' }],
  [
    'https://example.blogspot.com/feeds/posts/full?alt=rss',
    { key: 'blogspot:posts', format: 'rss' },
  ],
  ['https://example.blogspot.com/atom.xml', { key: 'blogspot:posts', format: 'atom' }],
  ['https://example.blogspot.co.uk/feeds/posts/default', { key: 'blogspot:posts', format: 'atom' }],
  ['https://example.blogspot.co.jp/feeds/posts/default', { key: 'blogspot:posts', format: 'atom' }],
  ['http://example.blogspot.com/feeds/posts/default', { key: 'blogspot:posts', format: 'atom' }],
  [
    'https://example.blogspot.com/feeds/posts/summary',
    { key: 'blogspot:posts-summary', format: 'atom' },
  ],
  [
    'https://example.blogspot.com/feeds/posts/summary?alt=rss',
    { key: 'blogspot:posts-summary', format: 'rss' },
  ],
  [
    'https://example.blogspot.com/feeds/comments/default?alt=rss',
    { key: 'blogspot:comments', format: 'rss' },
  ],
  [
    'https://example.blogspot.com/feeds/comments/full',
    { key: 'blogspot:comments', format: 'atom' },
  ],
  [
    'https://example.blogspot.com/feeds/comments/summary',
    { key: 'blogspot:comments-summary', format: 'atom' },
  ],
  [
    'https://example.blogspot.com/feeds/comments/summary?alt=rss',
    { key: 'blogspot:comments-summary', format: 'rss' },
  ],
  [
    'https://example.blogspot.com/feeds/12345/comments/default',
    { key: 'blogspot:post-comments', format: 'atom' },
  ],
  [
    'https://example.blogspot.com/feeds/12345/comments/default?alt=rss',
    { key: 'blogspot:post-comments', format: 'rss' },
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/Call%20of%20Cthulhu',
    { key: 'blogspot:label', format: 'atom' },
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/Open%20Source?alt=rss',
    { key: 'blogspot:label', format: 'rss' },
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/Books/Comics',
    { key: 'blogspot:label', format: 'atom' },
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/Books/Comics?alt=rss',
    { key: 'blogspot:label', format: 'rss' },
  ],
  [
    'https://example.blogspot.com/feeds/posts/summary/-/Books',
    { key: 'blogspot:label-summary', format: 'atom' },
  ],
  [
    'https://example.blogspot.com/feeds/posts/summary/-/Books?alt=rss',
    { key: 'blogspot:label-summary', format: 'rss' },
  ],
]

const feedRefusedUrls = [
  'https://example.blogspot.com/search/label/News',
  'https://www.blogspot.com/feeds/posts/default',
  'https://blog.example.blogspot.com/feeds/posts/default',
  'https://example.org/feeds/posts/default',
  'http://www.example.org/feeds/posts/default?alt=rss',
  'https://example.org/feeds/12345/comments/default',
  'https://example.org/feeds/posts/default/-/Books',
]

type FeedKey = Parameters<typeof blogspot.getFeedUrl>[0]

type HostCase = [string, FeedKey, FeedFormat, UrlValues]

const feedHostCases: Array<HostCase> = [
  ['http://www.example.org/feeds/posts/default', 'posts', 'atom', {}],
  ['http://www.example.org/feeds/posts/default?alt=rss', 'posts', 'rss', {}],
  ['http://www.example.org/feeds/posts/summary', 'posts-summary', 'atom', {}],
  ['http://www.example.org/feeds/posts/summary?alt=rss', 'posts-summary', 'rss', {}],
  ['http://www.example.org/feeds/comments/default', 'comments', 'atom', {}],
  ['http://www.example.org/feeds/comments/default?alt=rss', 'comments', 'rss', {}],
  ['http://www.example.org/feeds/comments/summary', 'comments-summary', 'atom', {}],
  ['http://www.example.org/feeds/comments/summary?alt=rss', 'comments-summary', 'rss', {}],
  [
    'http://www.example.org/feeds/12345/comments/default',
    'post-comments',
    'atom',
    { postId: '12345' },
  ],
  [
    'http://www.example.org/feeds/12345/comments/default?alt=rss',
    'post-comments',
    'rss',
    { postId: '12345' },
  ],
  ['http://www.example.org/feeds/posts/default/-/Books', 'label', 'atom', { labels: 'Books' }],
  [
    'http://www.example.org/feeds/posts/default/-/Books?alt=rss',
    'label',
    'rss',
    { labels: 'Books' },
  ],
  [
    'http://www.example.org/feeds/posts/summary/-/Books',
    'label-summary',
    'atom',
    { labels: 'Books' },
  ],
  [
    'http://www.example.org/feeds/posts/summary/-/Books?alt=rss',
    'label-summary',
    'rss',
    { labels: 'Books' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.blogspot.com/feeds/posts/default/-/Call+of+Cthulhu',
    'https://example.blogspot.com/feeds/posts/default/-/Call+of+Cthulhu',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/C%2B%2B',
    'https://example.blogspot.com/feeds/posts/default/-/C%2B%2B',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/a%3Ab',
    'https://example.blogspot.com/feeds/posts/default/-/a:b',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/a%2Fb',
    'https://example.blogspot.com/feeds/posts/default/-/a%2Fb',
  ],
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
    'http://example.blogspot.com/feeds/posts/default',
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
    'https://example.blogspot.com/rss.xml?alt=atom',
    'https://example.blogspot.com/feeds/posts/default?alt=rss',
  ],
  [
    'https://example.blogspot.com/atom.xml?alt=atom',
    'https://example.blogspot.com/feeds/posts/default',
  ],
  [
    'https://example.blogspot.com/feeds/posts/summary?alt=atom',
    'https://example.blogspot.com/feeds/posts/summary',
  ],
  [
    'https://example.blogspot.com/feeds/comments/default?alt=atom',
    'https://example.blogspot.com/feeds/comments/default',
  ],
  [
    'https://example.blogspot.com/feeds/posts/default/-/tech?alt=atom',
    'https://example.blogspot.com/feeds/posts/default/-/tech',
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
    'http://example.blogspot.com/feeds/posts/default?alt=rss&max-results=5&start-index=10',
  ],
  [
    'https://example.blogspot.in/feeds/posts/default/-/tech',
    'https://example.blogspot.com/feeds/posts/default/-/tech',
  ],
  [
    'https://example.blogspot.com/feeds/123456/comments/default?v=2',
    'https://example.blogspot.com/feeds/123456/comments/default',
  ],
  [
    'http://example.blogspot.com/feeds/posts/default?alt=%61tom',
    'http://example.blogspot.com/feeds/posts/default',
  ],
  [
    'http://example.blogspot.com/feeds/posts/default?alt=atom&alt=atom',
    'http://example.blogspot.com/feeds/posts/default',
  ],
]

describe('blogspot', () => {
  describe('getFeedHint', () => {
    it('should return the comments hint of an RSS comments feed on www.blogger.com', () => {
      const value = 'https://www.blogger.com/feeds/1234567890/comments/default?alt=rss'
      const expected: FeedHint = { key: 'blogspot:comments', format: 'rss' }

      expect(blogspot.getFeedHint(value)).toEqual(expected)
    })

    it('should return the post comments hint of a feed on www.blogger.com', () => {
      const value = 'https://www.blogger.com/feeds/1234567890/12345/comments/default'
      const expected: FeedHint = { key: 'blogspot:post-comments', format: 'atom' }

      expect(blogspot.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a www.blogger.com feed that names no feed of a blog', () => {
      const value = 'https://www.blogger.com/feeds/1234567890/blogs'

      expect(blogspot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a host that is no Blogger host', () => {
      const value = 'https://example.com/feeds/1234567890/comments/default'

      expect(blogspot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an alt no row lists on a path that names the RSS feed', () => {
      const value = 'https://example.blogspot.com/rss.xml?alt=rss2'

      expect(blogspot.getFeedHint(value)).toBeUndefined()
    })

    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(blogspot, [value, expected], false)
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogspot.com/feeds/posts/default'

      expect(blogspot.getFeedHint(value)).toBeUndefined()
    })

    it('should return the atom hint for an alt name followed by +', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?alt+=atom'
      const expected: FeedHint = { key: 'blogspot:posts', format: 'atom' }

      expect(blogspot.getFeedHint(value)).toEqual(expected)
    })

    it('should return the atom hint for a default alt under an escaped name', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?%61lt=atom'
      const expected: FeedHint = { key: 'blogspot:posts', format: 'atom' }

      expect(blogspot.getFeedHint(value)).toEqual(expected)
    })

    it('should return the atom hint for a default alt with an escaped value', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?alt=%61tom'
      const expected: FeedHint = { key: 'blogspot:posts', format: 'atom' }

      expect(blogspot.getFeedHint(value)).toEqual(expected)
    })

    it.each(feedRefusedUrls)('should return undefined for %s', (value) => {
      expect(blogspot.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    const customDomainPage = 'http://www.example.org/2024/01/post.html'
    const countryDomainPage = 'http://example.blogspot.de/2024/01/post.html'

    it.each(feedHostCases)(
      'should write %s for a page on its own domain',
      (expected, key, format, value) => {
        const pageFeeds = blogspot.forSite(customDomainPage)

        expect(pageFeeds?.getFeedUrl(key, { values: value, format })).toBe(expected)
      },
    )

    it('should write the labels of a page on its own domain with a space escaped', () => {
      const value = { labels: 'Call of Cthulhu' }
      const expected = 'http://www.example.org/feeds/posts/default/-/Call%20of%20Cthulhu'
      const pageFeeds = blogspot.forSite(customDomainPage)

      expect(pageFeeds?.getFeedUrl('label', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should write the feed on blogspot.com for a blog name', () => {
      const value = { blog: 'example' }
      const expected = 'http://example.blogspot.com/feeds/posts/default?alt=rss'
      const pageFeeds = blogspot.forSite(countryDomainPage)

      expect(pageFeeds?.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should write the label feed on blogspot.com for a blog name', () => {
      const value = {
        blog: 'example',
        labels: 'Call of Cthulhu',
      }
      const expected = 'http://example.blogspot.com/feeds/posts/default/-/Call%20of%20Cthulhu'
      const pageFeeds = blogspot.forSite(countryDomainPage)

      expect(pageFeeds?.getFeedUrl('label', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should write the feed on the page host for a Blogspot page without a blog name', () => {
      const value = {}
      const expected = 'http://example.blogspot.de/feeds/posts/default'
      const pageFeeds = blogspot.forSite(countryDomainPage)

      expect(pageFeeds?.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })
  })

  describe('readUrl', () => {
    it('should read the post comments feed of a custom domain on any host', () => {
      const value = 'https://www.example.com/feeds/1234567/comments/default'
      const options = { isAnyHost: true }
      const expected = {
        key: 'post-comments',
        values: { postId: '1234567', scheme: 'https', host: 'www.example.com' },
      }

      expect(blogspot.readUrl(value, options)).toMatchObject(expected)
    })

    it('should return undefined for a word in place of the post id on any host', () => {
      const value = 'https://www.example.com/feeds/posts/comments/default'
      const options = { isAnyHost: true }

      expect(blogspot.readUrl(value, options)).toBeUndefined()
    })

    it('should read the RSS post comments feed of a custom domain on any host', () => {
      const value = 'https://www.example.com/feeds/1234567/comments/default?alt=rss'
      const options = { isAnyHost: true }
      const expected: FeedFormat = 'rss'
      const feed = blogspot.readUrl(value, options)

      expect(feed?.row.format).toBe(expected)
    })

    it('should read the post comments feed of a custom domain with a default alt', () => {
      const value = 'https://www.example.com/feeds/1234567/comments/default?alt=atom'
      const options = { base: [] }
      const expected: FeedFormat = 'atom'
      const feed = blogspot.readUrl(value, options)

      expect(feed?.row.format).toBe(expected)
    })

    it('should return undefined for the post comments feed of a custom domain without options', () => {
      const value = 'https://www.example.com/feeds/1234567/comments/default'

      expect(blogspot.readUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a custom domain', () => {
      const value = 'http://www.example.org/feeds/posts/default'

      expect(blogspot.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an RSS feed on a custom domain', () => {
      const value = 'https://example.org/feeds/posts/default?alt=rss'

      expect(blogspot.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an escaped alt=rss on a path that names the Atom feed', () => {
      const value = 'https://example.blogspot.com/atom.xml?%61lt=rss'

      expect(blogspot.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should drop an alt name followed by +', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?alt+=atom'
      const expected = 'http://example.blogspot.com/feeds/posts/default'

      expect(blogspot.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a default alt beside alt=rss', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?alt=atom&alt=rss'

      expect(blogspot.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a default alt under an escaped name, which stays strict', () => {
      const value = 'http://example.blogspot.com/feeds/posts/default?%61lt=atom'

      expect(blogspot.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an alt name split by a tab', () => {
      const value = 'https://example.blogspot.com/atom.xml?al\tt=rss'

      expect(blogspot.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for alt=rss on a path that names the Atom feed', () => {
      const value = 'https://example.blogspot.com/atom.xml?alt=rss'

      expect(blogspot.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an alias with a port and a default alt', () => {
      const value = 'http://example.blogspot.de:8080/feeds/posts/default?alt=atom'

      expect(blogspot.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(blogspot, [value, expected], false)
    })

    it('should keep a feed already on blogspot.com over https', () => {
      const value = 'https://example.blogspot.com/feeds/posts/default'

      expect(blogspot.getMainFeedUrl(value)).toBe(value)
    })

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.example.blogspot.com/feeds/posts/default'
      const expected = 'http://example.blogspot.com/feeds/posts/default'

      expect(blogspot.getMainFeedUrl(value)).toBe(expected)
    })
  })
})
