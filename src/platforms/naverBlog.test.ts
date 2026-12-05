import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { naverBlog } from './naverBlog.js'

const feedClaimCases: Array<FeedClaimCase> = [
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

const feedMainUrlCases: Array<FeedMainUrlCase> = [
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

const feedMainUrls = [
  'https://rss.blog.naver.com/bob74.xml',
  'https://rss.blog.naver.com/alice.xml?rss=1.0',
  'https://rss.blog.naver.com/alice.xml?atom=0.3',
]

const feedLeftAloneUrls = ['https://blog.naver.com/prologue', 'https://example.com/prologue']

const pageCases: Array<PageCase> = [
  [
    'https://blog.naver.com/prologue',
    'blog',
    { host: 'blog.naver.com', blogId: 'prologue', scheme: 'https' },
  ],
  ['https://m.blog.naver.com/prologue', 'mobile-blog', { blogId: 'prologue' }],
  ['http://m.blog.naver.com/prologue', 'mobile-blog', { blogId: 'prologue' }],
  [
    'https://m.blog.naver.com/prologue/223000000000',
    'post',
    { host: 'm.blog.naver.com', blogId: 'prologue', logNo: '223000000000', scheme: 'https' },
  ],
  [
    'https://blog.naver.com/PostView.naver?blogId=prologue&logNo=223000000000',
    'post',
    { host: 'blog.naver.com', script: 'PostView.naver', blogId: 'prologue', scheme: 'https' },
  ],
  [
    'https://m.blog.naver.com/PostView.naver?blogId=prologue&logNo=223000000000',
    'post',
    { host: 'm.blog.naver.com', script: 'PostView.naver', blogId: 'prologue', scheme: 'https' },
  ],
  [
    'https://blog.naver.com/prologue/223000000000',
    'post',
    { host: 'blog.naver.com', blogId: 'prologue', logNo: '223000000000', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://m.blog.naver.com/prologue/', 'mobile-blog', { blogId: 'prologue' }],
  [
    'https://blog.naver.com/prologue/',
    'blog',
    { host: 'blog.naver.com', blogId: 'prologue', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.naver.com/BlogList.naver',
  'https://blog.naver.com/',
  'https://blog.naver.com',
  'https://naver.com/prologue',
  'https://example.com/prologue',
  'https://naver.com',
  'not-a-url',
]

describe('naverBlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(naverBlog, [value, expected], false)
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

      expect(naverBlog.feeds.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS 1.0 feed of a blog', () => {
      const value = { blogId: 'alice' }
      const expected = 'https://rss.blog.naver.com/alice.xml?rss=1.0'

      expect(naverBlog.feeds.getFeedUrl('blog', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom feed of a blog', () => {
      const value = { blogId: 'alice' }
      const expected = 'https://rss.blog.naver.com/alice.xml?atom=0.3'

      expect(naverBlog.feeds.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a blog when no format is named', () => {
      const value = { blogId: 'alice' }
      const expected = 'https://rss.blog.naver.com/alice.xml'

      expect(naverBlog.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the blog feed without a blog id', () => {
      const value = {}

      expect(naverBlog.feeds.getFeedUrl('blog', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for a blog id with a dot', () => {
      const value = { blogId: 'robots.txt' }

      expect(naverBlog.feeds.getFeedUrl('blog', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS feed at .xml, at the bare path and under blogRss.nhn', () => {
      const value = { blogId: 'alice' }
      const expected: FeedSpellings = {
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

      expect(naverBlog.feeds.getFeedSpellings('blog', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the RSS 1.0 feed at .xml, at the bare path and under blogRss.nhn', () => {
      const value = { blogId: 'alice' }
      const expected: FeedSpellings = {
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

      expect(naverBlog.feeds.getFeedSpellings('blog', { values: value, format: 'rdf' })).toEqual(
        expected,
      )
    })

    it('should return the Atom feed at .xml, at the bare path and under blogRss.nhn', () => {
      const value = { blogId: 'alice' }
      const expected: FeedSpellings = {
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

      expect(naverBlog.feeds.getFeedSpellings('blog', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(naverBlog, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(naverBlog, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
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

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(naverBlog.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(naverBlog.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://blog.naver.com/PostView.naver?BlogId=prologue&logNo=223000000000'
      const page = naverBlog.pages.readUrl(value)

      expect(page?.key).toBe('post')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(naverBlog.pages, [value, key, params], true)
      })
    })

    it('should build the mobile page of a blog', () => {
      const value = { blogId: 'prologue' }
      const expected = 'https://m.blog.naver.com/prologue'

      expect(naverBlog.pages.buildUrl('mobile-blog', value)).toBe(expected)
    })

    it('should build the desktop page of a blog on its host', () => {
      const value = {
        scheme: 'https',
        host: 'blog.naver.com',
        blogId: 'prologue',
      }
      const expected = 'https://blog.naver.com/prologue'

      expect(naverBlog.pages.buildUrl('blog', value)).toBe(expected)
    })
  })

  describe('favicons', () => {
    it('should read the share icon as a placeholder', () => {
      const value = 'https://ssl.pstatic.net/static/blog/icon/og_270x270.png'
      const expected = 'placeholder'
      const key = naverBlog.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should keep a profile image with its size', () => {
      const value =
        'https://blogpfthumb-phinf.pstatic.net/MjAyMjAxMTlfMzUg/MDAxNjQyNTUzNzgzNDYw.PNG.alice/Profile.png?type=f204_204'
      const expected =
        'https://blogpfthumb-phinf.pstatic.net/MjAyMjAxMTlfMzUg/MDAxNjQyNTUzNzgzNDYw.PNG.alice/Profile.png?type=f204_204'

      expect(naverBlog.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
