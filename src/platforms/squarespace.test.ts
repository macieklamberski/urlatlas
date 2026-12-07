import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { squarespace } from './squarespace.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://alice.squarespace.com/blog?format=rss',
    { key: 'squarespace:collection', format: 'rss' },
  ],
  [
    'http://alice.squarespace.com/podcast?format=rss',
    { key: 'squarespace:collection', format: 'rss' },
  ],
  ['https://alice.squarespace.com/?format=rss', { key: 'squarespace:collection', format: 'rss' }],
  [
    'https://alice.squarespace.com/en/blog?format=rss',
    { key: 'squarespace:collection', format: 'rss' },
  ],
  [
    'https://alice.squarespace.com/blog?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt',
    { key: 'squarespace:collection', format: 'rss' },
  ],
  [
    'https://alice.squarespace.com/?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt',
    { key: 'squarespace:collection', format: 'rss' },
  ],
  ['http://alice.squarespace.com/blog/rss.xml', { key: 'squarespace:collection', format: 'rss' }],
  [
    'http://alice.squarespace.com/blog/rss.xml;jsessionid=ABC123.v5-web001',
    { key: 'squarespace:collection', format: 'rss' },
  ],
  ['http://alice.squarespace.com/blog/atom.xml', { key: 'squarespace:collection', format: 'atom' }],
  [
    'http://alice.squarespace.com/blog/atom.xml;jsessionid=ABC123.v5-web001',
    { key: 'squarespace:collection', format: 'atom' },
  ],
  ['http://alice.squarespace.com/blog/rdf.xml', { key: 'squarespace:collection', format: 'rdf' }],
  [
    'http://alice.squarespace.com/blog/rdf.xml;jsessionid=ABC123.v5-web001',
    { key: 'squarespace:collection', format: 'rdf' },
  ],
  [
    'https://alice.squarespace.com/blog?category=News&format=rss',
    { key: 'squarespace:category', format: 'rss' },
  ],
  [
    'https://alice.squarespace.com/resources?category=Bible+Talks&format=rss',
    { key: 'squarespace:category', format: 'rss' },
  ],
  [
    'https://alice.squarespace.com/blog/category/News?format=rss',
    { key: 'squarespace:category', format: 'rss' },
  ],
  [
    'https://alice.squarespace.com/?category=Podcast&format=rss',
    { key: 'squarespace:category', format: 'rss' },
  ],
  [
    'http://alice.squarespace.com/blog/rss.xml?categoryId=12345',
    { key: 'squarespace:category', format: 'rss' },
  ],
  [
    'http://alice.squarespace.com/blog/rss.xml;jsessionid=ABC123.v5-web001?categoryId=12345',
    { key: 'squarespace:category', format: 'rss' },
  ],
  [
    'http://alice.squarespace.com/blog/atom.xml?categoryId=12345',
    { key: 'squarespace:category', format: 'atom' },
  ],
  [
    'http://alice.squarespace.com/blog/atom.xml;jsessionid=ABC123.v5-web001?categoryId=12345',
    { key: 'squarespace:category', format: 'atom' },
  ],
  [
    'http://alice.squarespace.com/blog/rdf.xml?categoryId=12345',
    { key: 'squarespace:category', format: 'rdf' },
  ],
  [
    'http://alice.squarespace.com/blog/rdf.xml;jsessionid=ABC123.v5-web001?categoryId=12345',
    { key: 'squarespace:category', format: 'rdf' },
  ],
  ['https://alice.squarespace.com/podcast?format=rss&tag=example', { key: 'squarespace:tag' }],
  ['https://alice.squarespace.com/?tag=podcast&format=rss', { key: 'squarespace:tag' }],
  ['https://alice.squarespace.com/blog/tag/podcast?format=rss', { key: 'squarespace:tag' }],
  ['http://alice.squarespace.com/blog/rss-comments.xml', { key: 'squarespace:comments' }],
  [
    'http://alice.squarespace.com/blog/rss-comments.xml;jsessionid=ABC123.v5-web001',
    { key: 'squarespace:comments' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://alice.squarespace.com/blog/?format=rss',
    { key: 'squarespace:collection', format: 'rss' },
  ],
  [
    'https://alice.squarespace.com/blog/?category=News&format=rss',
    { key: 'squarespace:category', format: 'rss' },
  ],
  ['http://alice.squarespace.com/blog/?tag=example&format=rss', { key: 'squarespace:tag' }],
]

const feedCustomDomainValues: Array<string> = [
  'https://example.com/blog?format=rss',
  'https://example.com/?format=rss',
  'https://example.com/en/blog?format=rss',
  'https://example.com/blog?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt',
  'https://example.com/?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt',
  'http://example.com/blog/rss.xml',
  'http://example.com/blog/rss.xml;jsessionid=ABC123.v5-web001',
  'http://example.com/blog/atom.xml',
  'http://example.com/blog/atom.xml;jsessionid=ABC123.v5-web001',
  'http://example.com/blog/rdf.xml',
  'http://example.com/blog/rdf.xml;jsessionid=ABC123.v5-web001',
  'https://example.com/blog/category/News?format=rss',
  'http://example.com/blog/rss.xml?categoryId=12345',
  'http://example.com/blog/rss.xml;jsessionid=ABC123.v5-web001?categoryId=12345',
  'http://example.com/blog/atom.xml?categoryId=12345',
  'https://example.com/?category=Podcast&format=rss',
  'https://example.com/?format=rss&tag=podcast',
  'https://example.com/blog/tag/podcast?format=rss',
  'http://example.com/blog/rss-comments.xml',
  'http://example.com/blog/rss-comments.xml;jsessionid=ABC123.v5-web001',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://alice.squarespace.com/blog/category/Bible+Talks?format=rss',
    'https://alice.squarespace.com/blog?category=Bible%20Talks&format=rss',
  ],
  [
    'https://alice.squarespace.com/blog/tag/new+music?format=rss',
    'https://alice.squarespace.com/blog?tag=new%20music&format=rss',
  ],
  [
    'https://alice.squarespace.com/podcast?format=rss&tag=example',
    'https://alice.squarespace.com/podcast?tag=example&format=rss',
  ],
  [
    'https://alice.squarespace.com/blog?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt',
    'https://alice.squarespace.com/blog?format=rss',
  ],
  [
    'https://alice.squarespace.com/?format=sqsp_rss_wceoq1kgqnmf2cn9czutlluofr44tazt',
    'https://alice.squarespace.com/?format=rss',
  ],
  [
    'http://alice.squarespace.com/blog/rss.xml;jsessionid=ABC123.v5-web001',
    'http://alice.squarespace.com/blog/rss.xml',
  ],
  [
    'http://alice.squarespace.com/blog/atom.xml;jsessionid=ABC123.v5-web001',
    'http://alice.squarespace.com/blog/atom.xml',
  ],
  [
    'http://alice.squarespace.com/blog/rdf.xml;jsessionid=ABC123.v5-web001',
    'http://alice.squarespace.com/blog/rdf.xml',
  ],
  [
    'https://alice.squarespace.com/blog/category/News?format=rss',
    'https://alice.squarespace.com/blog?category=News&format=rss',
  ],
  [
    'https://alice.squarespace.com/blog?format=rss&category=News',
    'https://alice.squarespace.com/blog?category=News&format=rss',
  ],
  [
    'http://alice.squarespace.com/blog/rss.xml;jsessionid=ABC123.v5-web001?categoryId=12345',
    'http://alice.squarespace.com/blog/rss.xml?categoryId=12345',
  ],
  [
    'http://alice.squarespace.com/blog/atom.xml;jsessionid=ABC123.v5-web001?categoryId=12345',
    'http://alice.squarespace.com/blog/atom.xml?categoryId=12345',
  ],
  [
    'http://alice.squarespace.com/blog/rdf.xml;jsessionid=ABC123.v5-web001?categoryId=12345',
    'http://alice.squarespace.com/blog/rdf.xml?categoryId=12345',
  ],
  [
    'https://alice.squarespace.com/blog/tag/podcast?format=rss',
    'https://alice.squarespace.com/blog?tag=podcast&format=rss',
  ],
  [
    'http://alice.squarespace.com/blog/rss-comments.xml;jsessionid=ABC123.v5-web001',
    'http://alice.squarespace.com/blog/rss-comments.xml',
  ],
]

const feedUnchangedValues: Array<string> = [
  'https://alice.squarespace.com/blog?format=sqsp_rss_abc123',
  'https://example.com/blog/category/News?format=rss',
]

const feedMainUrls = [
  'https://alice.squarespace.com/blog?format=rss',
  'http://alice.squarespace.com/podcast?format=rss',
  'https://alice.squarespace.com/?format=rss',
  'https://alice.squarespace.com/en/blog?format=rss',
  'http://alice.squarespace.com/blog/rss.xml',
  'https://alice.squarespace.com/blog/rss.xml',
  'http://alice.squarespace.com/blog/atom.xml',
  'http://alice.squarespace.com/blog/rdf.xml',
  'https://alice.squarespace.com/blog?category=News&format=rss',
  'http://alice.squarespace.com/blog/rss.xml?categoryId=12345',
  'http://alice.squarespace.com/blog/rss-comments.xml',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/blog/category/C%2B%2B',
    'category',
    {
      collection: 'blog',
      category: 'C++',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/resources/category/Bible+Talks',
    'category',
    {
      collection: 'resources',
      category: 'Bible Talks',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/blog/tag/new+music/',
    'tag',
    {
      collection: 'blog',
      tag: 'new music',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/blog',
    'collection',
    { collection: 'blog', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/a-post',
    'collection',
    { collection: 'blog', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/category/Bible%20Talks',
    'category',
    { collection: 'blog', category: 'Bible Talks', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog?category=News',
    'category',
    { collection: 'blog', category: 'News', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/tag/travel',
    'tag',
    { collection: 'blog', tag: 'travel', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog?tag=travel',
    'tag',
    { collection: 'blog', tag: 'travel', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/tag/travel?category=News',
    'category',
    { collection: 'blog', category: 'News', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog?category=News&tag=travel',
    'category',
    { collection: 'blog', category: 'News', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/category',
    'collection',
    { collection: 'blog', scheme: 'https', host: 'example.com' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/blog/Category/News/',
    'category',
    { collection: 'blog', category: 'News', scheme: 'https', host: 'example.com' },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com/?category=News',
]

describe('squarespace', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(squarespace, [value, expected], false)
    })

    it.each(feedCustomDomainValues)(
      'should return undefined for %s on a custom domain',
      (value) => {
        expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
      },
    )

    it('should return undefined for a collection page', () => {
      const value = 'https://alice.squarespace.com/blog'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site root', () => {
      const value = 'https://alice.squarespace.com/'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://alice.squarespace.com/blog/category/News'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection page filtered by category', () => {
      const value = 'https://alice.squarespace.com/blog?category=News'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another format value', () => {
      const value = 'https://alice.squarespace.com/blog?format=json'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another sqsp_rss format value', () => {
      const value = 'https://alice.squarespace.com/blog?format=sqsp_rss_abc123'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection feed three segments deep', () => {
      const value = 'https://alice.squarespace.com/en/news/blog?format=rss'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file of a collection', () => {
      const value = 'https://alice.squarespace.com/blog/feed.xml'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.squarespace.com/blog?format=rss'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://squarespace.com/blog?format=rss'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.squarespace.com/news?format=rss'

      expect(squarespace.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(squarespace, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a collection', () => {
      const value = 'https://alice.squarespace.com/blog/2020/1/a-post'
      const params = { collection: 'blog' }
      const expected = 'https://alice.squarespace.com/blog?format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('collection', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a collection', () => {
      const value = 'http://alice.squarespace.com/blog'
      const params = { collection: 'blog' }
      const expected = 'http://alice.squarespace.com/blog/atom.xml'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('collection', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RDF feed of a collection', () => {
      const value = 'http://alice.squarespace.com/blog'
      const params = { collection: 'blog' }
      const expected = 'http://alice.squarespace.com/blog/rdf.xml'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('collection', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS feed of the site root without a collection', () => {
      const value = 'https://alice.squarespace.com/'
      const expected = 'https://alice.squarespace.com/?format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('collection', { format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = 'http://alice.squarespace.com/podcast'
      const params = { collection: 'podcast' }
      const expected = 'http://alice.squarespace.com/podcast?format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('collection', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the collection feed of a site on its own domain', () => {
      const value = 'https://example.com/blog'
      const params = { collection: 'blog' }
      const expected = 'https://example.com/blog?format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('collection', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = 'https://alice.squarespace.com/blog/category/News'
      const params = {
        collection: 'blog',
        category: 'News',
      }
      const expected = 'https://alice.squarespace.com/blog?category=News&format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should encode a space in a category name', () => {
      const value = 'https://alice.squarespace.com/resources/category/Bible+Talks'
      const params = {
        collection: 'resources',
        category: 'Bible Talks',
      }
      const expected = 'https://alice.squarespace.com/resources?category=Bible%20Talks&format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a category of the site root', () => {
      const value = 'https://alice.squarespace.com/'
      const params = { category: 'Podcast' }
      const expected = 'https://alice.squarespace.com/?category=Podcast&format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of a category id', () => {
      const value = 'http://alice.squarespace.com/blog'
      const params = {
        collection: 'blog',
        categoryId: '12345',
      }
      const expected = 'http://alice.squarespace.com/blog/rss.xml?categoryId=12345'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a category id', () => {
      const value = 'http://alice.squarespace.com/blog'
      const params = {
        collection: 'blog',
        categoryId: '12345',
      }
      const expected = 'http://alice.squarespace.com/blog/atom.xml?categoryId=12345'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RDF feed of a category id', () => {
      const value = 'http://alice.squarespace.com/blog'
      const params = {
        collection: 'blog',
        categoryId: '12345',
      }
      const expected = 'http://alice.squarespace.com/blog/rdf.xml?categoryId=12345'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should return undefined for the Atom feed of a category name', () => {
      const value = 'https://alice.squarespace.com/blog'
      const params = {
        collection: 'blog',
        category: 'News',
      }
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for the category feed without a category', () => {
      const value = 'https://alice.squarespace.com/blog'
      const params = { collection: 'blog' }
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should build the feed of a tag', () => {
      const value = 'https://alice.squarespace.com/blog/tag/example'
      const params = {
        collection: 'blog',
        tag: 'example',
      }
      const expected = 'https://alice.squarespace.com/blog?tag=example&format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should encode a plus and a space in a tag', () => {
      const value = 'https://alice.squarespace.com/blog'
      const params = {
        collection: 'blog',
        tag: 'c++ tips',
      }
      const expected = 'https://alice.squarespace.com/blog?tag=c%2B%2B%20tips&format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should build the feed of a tag of the site root', () => {
      const value = 'https://alice.squarespace.com/'
      const params = { tag: 'podcast' }
      const expected = 'https://alice.squarespace.com/?tag=podcast&format=rss'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.squarespace.com/blog'
      const params = { collection: 'blog' }
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBeUndefined()
    })

    it('should build the comments feed of a collection', () => {
      const value = 'http://alice.squarespace.com/blog'
      const params = { collection: 'blog' }
      const expected = 'http://alice.squarespace.com/blog/rss-comments.xml'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { values: params })).toBe(expected)
    })

    it('should return undefined for the comments feed without a collection', () => {
      const value = 'http://alice.squarespace.com/'
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBeUndefined()
    })

    it('should return undefined without the page of a site', () => {
      const value = { collection: 'blog' }
      const feedUrl = squarespace.feeds.getFeedUrl('collection', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a category with its hint', () => {
      const value = 'https://alice.squarespace.com/blog/category/News'
      const params = {
        collection: 'blog',
        category: 'News',
      }
      const expected: FeedEntry = {
        uri: 'https://alice.squarespace.com/blog?category=News&format=rss',
        hint: { key: 'squarespace:category', format: 'rss' },
      }
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('category', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the feed of a tag with its hint', () => {
      const value = 'https://alice.squarespace.com/blog/tag/example'
      const params = {
        collection: 'blog',
        tag: 'example',
      }
      const expected: FeedEntry = {
        uri: 'https://alice.squarespace.com/blog?tag=example&format=rss',
        hint: { key: 'squarespace:tag' },
      }
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('tag', { values: params })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the category feed by query and by path', () => {
      const value = 'https://alice.squarespace.com/blog'
      const params = {
        collection: 'blog',
        category: 'News',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.squarespace.com/blog?category=News&format=rss',
          'https://alice.squarespace.com/blog/category/News?format=rss',
        ],
        hint: { key: 'squarespace:category', format: 'rss' },
      }
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('category', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the tag feed by query and by path', () => {
      const value = 'https://alice.squarespace.com/blog'
      const params = {
        collection: 'blog',
        tag: 'example',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.squarespace.com/blog?tag=example&format=rss',
          'https://alice.squarespace.com/blog/tag/example?format=rss',
        ],
        hint: { key: 'squarespace:tag' },
      }
      const pageFeeds = squarespace.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('tag', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(squarespace, [value, value], false)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(squarespace, [value, expected], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [squarespace])).toBeUndefined()
    })

    it('should drop www in front of a site under http', () => {
      const value = 'http://www.alice.squarespace.com/blog?format=rss'
      const expected = 'http://alice.squarespace.com/blog?format=rss'

      expect(getMainFeedUrl(value, [squarespace])).toBe(expected)
    })

    it('should write a tag feed on any host as its main URL', () => {
      const value = 'https://blog.example.org/journal/tag/cats?format=rss'
      const options = { isAnyHost: true }
      const expected = 'https://blog.example.org/journal?tag=cats&format=rss'

      expect(squarespace.feeds.getMainFeedUrl(value, options)).toBe(expected)
    })

    it('should write a tag with a plus on any host as its main URL', () => {
      const value = 'https://blog.example.org/journal/tag/big+cats?format=rss'
      const options = { isAnyHost: true }
      const expected = 'https://blog.example.org/journal?tag=big%20cats&format=rss'

      expect(squarespace.feeds.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(squarespace.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedAnyHostPageValues)('should return undefined for %s on any host', (value) => {
      const options = { isAnyHost: true }

      expect(squarespace.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a tag page of a squarespace.com site', () => {
      const value = 'https://alice.squarespace.com/blog?tag=travel'
      const expected = {
        collection: 'blog',
        tag: 'travel',
        scheme: 'https',
        host: 'alice.squarespace.com',
      }
      const page = squarespace.pages.readUrl(value)

      expect(page?.values).toEqual(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          expectRead(squarespace.pages, [value, key, params], true, { isAnyHost: true })
        },
      )
    })
  })
})
