import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { naverBlog } from './naverBlog.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://rss.blog.naver.com/bob74.xml', { key: 'naver-blog:blog', format: 'rss' }],
  ['https://rss.blog.naver.com/carol-notes.xml', { key: 'naver-blog:blog', format: 'rss' }],
  ['http://rss.blog.naver.com/prologue.xml', { key: 'naver-blog:blog', format: 'rss' }],
  ['https://rss.blog.naver.com/alice', { key: 'naver-blog:blog', format: 'rss' }],
  ['http://rss.blog.naver.com/alice', { key: 'naver-blog:blog', format: 'rss' }],
  [
    'https://rss.blog.naver.com/rss/blogRss.nhn?blogId=alice',
    { key: 'naver-blog:blog', format: 'rss' },
  ],
  ['https://rss.blog.naver.com/alice.xml?rss=1.0', { key: 'naver-blog:blog', format: 'rdf' }],
  ['http://rss.blog.naver.com/alice?rss=1.0', { key: 'naver-blog:blog', format: 'rdf' }],
  [
    'https://rss.blog.naver.com/rss/blogRss.nhn?blogId=alice&rss=1.0',
    { key: 'naver-blog:blog', format: 'rdf' },
  ],
  ['https://rss.blog.naver.com/alice.xml?atom=0.3', { key: 'naver-blog:blog', format: 'atom' }],
  ['https://rss.blog.naver.com/alice?atom=0.3', { key: 'naver-blog:blog', format: 'atom' }],
  [
    'https://rss.blog.naver.com/rss/blogRss.nhn?atom=0.3&blogId=alice',
    { key: 'naver-blog:blog', format: 'atom' },
  ],
]

const mainUrlCases: Array<[string, string]> = [
  ['http://rss.blog.naver.com/prologue.xml', 'https://rss.blog.naver.com/prologue.xml'],
  ['https://rss.blog.naver.com/alice', 'https://rss.blog.naver.com/alice.xml'],
  ['http://rss.blog.naver.com/alice', 'https://rss.blog.naver.com/alice.xml'],
  [
    'https://rss.blog.naver.com/rss/blogRss.nhn?blogId=alice',
    'https://rss.blog.naver.com/alice.xml',
  ],
  ['http://rss.blog.naver.com/alice?rss=1.0', 'https://rss.blog.naver.com/alice.xml?rss=1.0'],
  [
    'https://rss.blog.naver.com/rss/blogRss.nhn?blogId=alice&rss=1.0',
    'https://rss.blog.naver.com/alice.xml?rss=1.0',
  ],
  ['https://rss.blog.naver.com/alice?atom=0.3', 'https://rss.blog.naver.com/alice.xml?atom=0.3'],
  [
    'https://rss.blog.naver.com/rss/blogRss.nhn?atom=0.3&blogId=alice',
    'https://rss.blog.naver.com/alice.xml?atom=0.3',
  ],
]

const leftAloneUrls = [
  'https://rss.blog.naver.com/bob74.xml',
  'https://rss.blog.naver.com/alice.xml?rss=1.0',
  'https://rss.blog.naver.com/alice.xml?atom=0.3',
  'https://blog.naver.com/prologue',
  'https://example.com/prologue',
]

describe('naverBlog', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(naverBlog.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.naver.com/prologue'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an xml path on the blog host', () => {
      const value = 'https://blog.naver.com/prologue.xml'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an xml path on the mobile blog host', () => {
      const value = 'https://m.blog.naver.com/prologue.xml'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the root of the feed host', () => {
      const value = 'https://rss.blog.naver.com/'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a nested path on the feed host', () => {
      const value = 'https://rss.blog.naver.com/prologue/223000000000.xml'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed script without a blog id', () => {
      const value = 'https://rss.blog.naver.com/rss/blogRss.nhn'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an rss version no row lists', () => {
      const value = 'https://rss.blog.naver.com/alice.xml?rss=2.0'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/prologue.xml'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file on the feed host', () => {
      const value = 'https://rss.blog.naver.com/robots.txt'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a dotted name in front of .xml', () => {
      const value = 'https://rss.blog.naver.com/robots.txt.xml'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed script with a dotted blog id', () => {
      const value = 'https://rss.blog.naver.com/rss/blogRss.nhn?blogId=robots.txt'

      expect(naverBlog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a blog', () => {
      const value = { blogId: 'alice' }
      const expected = 'https://rss.blog.naver.com/alice.xml'

      expect(naverBlog.feeds.getFeedUrl('blog', value, 'rss')).toBe(expected)
    })

    it('should build the RSS 1.0 feed of a blog', () => {
      const value = { blogId: 'alice' }
      const expected = 'https://rss.blog.naver.com/alice.xml?rss=1.0'

      expect(naverBlog.feeds.getFeedUrl('blog', value, 'rdf')).toBe(expected)
    })

    it('should build the Atom feed of a blog', () => {
      const value = { blogId: 'alice' }
      const expected = 'https://rss.blog.naver.com/alice.xml?atom=0.3'

      expect(naverBlog.feeds.getFeedUrl('blog', value, 'atom')).toBe(expected)
    })

    it('should build the RSS feed of a blog when no format is named', () => {
      const value = { blogId: 'alice' }
      const expected = 'https://rss.blog.naver.com/alice.xml'

      expect(naverBlog.feeds.getFeedUrl('blog', value)).toBe(expected)
    })

    it('should return undefined for the blog feed without a blog id', () => {
      const value = {}

      expect(naverBlog.feeds.getFeedUrl('blog', value, 'rss')).toBeUndefined()
    })

    it('should return undefined for a blog id with a dot', () => {
      const value = { blogId: 'robots.txt' }

      expect(naverBlog.feeds.getFeedUrl('blog', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS feed at .xml, at the bare path and under blogRss.nhn', () => {
      const value = { blogId: 'alice' }
      const expected: FeedEntry = {
        uri: [
          'https://rss.blog.naver.com/alice.xml',
          'https://rss.blog.naver.com/alice',
          'https://rss.blog.naver.com/rss/blogRss.nhn?blogId=alice',
        ],
        hint: {
          key: 'naver-blog:blog',
          format: 'rss',
        },
      }

      expect(naverBlog.feeds.getFeedSpellings('blog', value, 'rss')).toEqual(expected)
    })

    it('should return the RSS 1.0 feed at .xml, at the bare path and under blogRss.nhn', () => {
      const value = { blogId: 'alice' }
      const expected: FeedEntry = {
        uri: [
          'https://rss.blog.naver.com/alice.xml?rss=1.0',
          'https://rss.blog.naver.com/alice?rss=1.0',
          'https://rss.blog.naver.com/rss/blogRss.nhn?blogId=alice&rss=1.0',
        ],
        hint: {
          key: 'naver-blog:blog',
          format: 'rdf',
        },
      }

      expect(naverBlog.feeds.getFeedSpellings('blog', value, 'rdf')).toEqual(expected)
    })

    it('should return the Atom feed at .xml, at the bare path and under blogRss.nhn', () => {
      const value = { blogId: 'alice' }
      const expected: FeedEntry = {
        uri: [
          'https://rss.blog.naver.com/alice.xml?atom=0.3',
          'https://rss.blog.naver.com/alice?atom=0.3',
          'https://rss.blog.naver.com/rss/blogRss.nhn?atom=0.3&blogId=alice',
        ],
        hint: {
          key: 'naver-blog:blog',
          format: 'atom',
        },
      }

      expect(naverBlog.feeds.getFeedSpellings('blog', value, 'atom')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [naverBlog])).toBe(expected)
    })

    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [naverBlog])).toBeUndefined()
    })

    it('should return undefined for a file on the feed host', () => {
      const value = 'https://rss.blog.naver.com/robots.txt'

      expect(getMainFeedUrl(value, [naverBlog])).toBeUndefined()
    })

    it('should return undefined for the feed script with a dotted blog id', () => {
      const value = 'https://rss.blog.naver.com/rss/blogRss.nhn?blogId=robots.txt'

      expect(getMainFeedUrl(value, [naverBlog])).toBeUndefined()
    })
  })
})
