import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { shinobi } from './shinobi.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.blog.shinobi.jp/RSS/', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/RSS/200/', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/OPML', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/RSS/091/', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/RSS/091/index.rdf', { key: 'shinobi:posts', format: 'rss' }],
  ['http://example.blog.shinobi.jp/atom', { key: 'shinobi:posts', format: 'atom' }],
  ['https://example.blog.shinobi.jp/RSS/100/', { key: 'shinobi:posts', format: 'rdf' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://example.blog.shinobi.jp/RSS', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/RSS/200', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/RSS/RSS', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/RSS/200/RSS', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/RSS/091', { key: 'shinobi:posts', format: 'rss' }],
  ['https://example.blog.shinobi.jp/ATOM/', { key: 'shinobi:posts', format: 'atom' }],
  ['http://example.blog.shinobi.jp/ATOM/', { key: 'shinobi:posts', format: 'atom' }],
  ['https://example.blog.shinobi.jp/RSS/100', { key: 'shinobi:posts', format: 'rdf' }],
  ['https://example.blog.shinobi.jp/RSS/100/RSS', { key: 'shinobi:posts', format: 'rdf' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.blog.shinobi.jp/RSS/200/', 'https://example.blog.shinobi.jp/RSS/'],
  ['https://example.blog.shinobi.jp/RSS/RSS/', 'https://example.blog.shinobi.jp/RSS/'],
  ['https://example.blog.shinobi.jp/RSS/200/RSS/', 'https://example.blog.shinobi.jp/RSS/'],
  ['https://example.blog.shinobi.jp/OPML', 'https://example.blog.shinobi.jp/RSS/'],
  ['https://example.blog.shinobi.jp/RSS/091/', 'https://example.blog.shinobi.jp/RSS/'],
  ['https://example.blog.shinobi.jp/RSS/091/index.rdf', 'https://example.blog.shinobi.jp/RSS/'],
  ['https://example.blog.shinobi.jp/RSS/100/RSS/', 'https://example.blog.shinobi.jp/RSS/100/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.blog.shinobi.jp/ATOM/', 'https://example.blog.shinobi.jp/atom'],
  ['http://example.blog.shinobi.jp/ATOM', 'http://example.blog.shinobi.jp/atom'],
]

const feedMainUrls = [
  'https://example.blog.shinobi.jp/RSS/',
  'http://example.blog.shinobi.jp/RSS/',
  'https://example.blog.shinobi.jp/atom',
  'https://example.blog.shinobi.jp/RSS/100/',
]

const feedLeftAloneUrls = [
  'https://example.blog.shinobi.jp/Entry/1/',
  'https://example.3rin.net/RSS/200/',
]

const pageCases: Array<PageCase> = [
  ['https://example.blog.shinobi.jp/', 'blog', { blog: 'example' }],
  ['http://another.blog.shinobi.jp/Entry/1/', 'blog', { blog: 'another' }],
  ['https://blog.shinobi.jp/', 'portal', { scheme: 'https', host: 'blog.shinobi.jp' }],
  ['https://www.blog.shinobi.jp/', 'portal', { scheme: 'https', host: 'www.blog.shinobi.jp' }],
]

const refusedPageValues: Array<string> = ['https://example.3rin.net/', 'not-a-url']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.3rin.net/admin/img/blogheader_logo.png',
    'banner',
    { scheme: 'https', host: 'example.3rin.net' },
  ],
  [
    'https://example.blog.shinobi.jp/admin/img/blogheader_logo.png',
    'banner',
    { scheme: 'https', host: 'example.blog.shinobi.jp' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.3rin.net/Admin/img/BlogHeader_Logo.png',
    'banner',
    { scheme: 'https', host: 'example.3rin.net' },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.3rin.net/img/blogheader_logo.png',
  'https://example.3rin.net/admin/img/blogheader_logo.png/x',
]

describe('shinobi', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = shinobi.feeds.readUrl(value)

      expect(shinobi.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an entry page', () => {
      const value = 'https://example.blog.shinobi.jp/Entry/1/'

      expect(shinobi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://example.blog.shinobi.jp/'

      expect(shinobi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an RSS version no row lists', () => {
      const value = 'https://example.blog.shinobi.jp/RSS/300/'

      expect(shinobi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below another path', () => {
      const value = 'https://example.blog.shinobi.jp/Entry/RSS/'

      expect(shinobi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the blog portal', () => {
      const value = 'https://blog.shinobi.jp/RSS/'

      expect(shinobi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example.blog.shinobi.jp/RSS/'

      expect(shinobi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a Ninja Blog domain off the list', () => {
      const value = 'https://example.3rin.net/RSS/'

      expect(shinobi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/RSS/'

      expect(shinobi.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(shinobi.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of the blog an entry is on', () => {
      const value = 'https://example.blog.shinobi.jp/Entry/1/'
      const params = {}
      const expected = 'https://example.blog.shinobi.jp/RSS/'
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of the blog an entry is on', () => {
      const value = 'https://example.blog.shinobi.jp/Entry/1/'
      const params = {}
      const expected = 'https://example.blog.shinobi.jp/atom'
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS 1.0 feed of the blog an entry is on', () => {
      const value = 'https://example.blog.shinobi.jp/Entry/1/'
      const params = {}
      const expected = 'https://example.blog.shinobi.jp/RSS/100/'
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://example.blog.shinobi.jp/'
      const params = {}
      const expected = 'http://example.blog.shinobi.jp/RSS/'
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of a blog on a Ninja Blog domain off the list', () => {
      const value = 'https://example.3rin.net/Entry/1/'
      const params = {}
      const expected = 'https://example.3rin.net/RSS/'
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined without the page of a blog', () => {
      const value = {}

      expect(shinobi.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS 1.0 feed of a blog with its hint', () => {
      const value = 'https://example.blog.shinobi.jp/'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://example.blog.shinobi.jp/RSS/100/',
        hint: { key: 'shinobi:posts', format: 'rdf' },
      }
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: params, format: 'rdf' })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return every path the RSS feed answers under', () => {
      const value = 'https://example.blog.shinobi.jp/'
      const params = {}
      const expected: FeedSpellings = {
        uri: [
          'https://example.blog.shinobi.jp/RSS/',
          'https://example.blog.shinobi.jp/RSS/200/',
          'https://example.blog.shinobi.jp/RSS/RSS/',
          'https://example.blog.shinobi.jp/RSS/200/RSS/',
          'https://example.blog.shinobi.jp/OPML',
          'https://example.blog.shinobi.jp/RSS/091/',
          'https://example.blog.shinobi.jp/RSS/091/index.rdf',
        ],
        hint: { key: 'shinobi:posts', format: 'rss' },
      }
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return every path the RSS 1.0 feed answers under', () => {
      const value = 'https://example.blog.shinobi.jp/'
      const params = {}
      const expected: FeedSpellings = {
        uri: [
          'https://example.blog.shinobi.jp/RSS/100/',
          'https://example.blog.shinobi.jp/RSS/100/RSS/',
        ],
        hint: { key: 'shinobi:posts', format: 'rdf' },
      }
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'rdf' })).toEqual(
        expected,
      )
    })

    it('should return the one path the Atom feed answers under', () => {
      const value = 'https://example.blog.shinobi.jp/'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://example.blog.shinobi.jp/atom',
        hint: { key: 'shinobi:posts', format: 'atom' },
      }
      const pageFeeds = shinobi.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = shinobi.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [shinobi])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = shinobi.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [shinobi])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [shinobi])).toBeUndefined()
    })

    it('should write an alias path without its trailing slash as its main URL', () => {
      const value = 'https://example.blog.shinobi.jp/RSS/200'
      const expected = 'https://example.blog.shinobi.jp/RSS/'

      expect(getMainFeedUrl(value, [shinobi])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [shinobi])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = shinobi.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(shinobi.pages.readUrl(value)).toBeUndefined()
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = shinobi.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedAnyHostPageValues)('should return undefined for %s on any host', (value) => {
      const options = { isAnyHost: true }

      expect(shinobi.pages.readUrl(value, options)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          const options = { isAnyHost: true }
          const page: UrlMatch<string, UrlRow> | undefined = shinobi.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
