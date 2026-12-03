import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ameblo } from './ameblo.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rssblog.ameba.jp/bob6262/rss20.xml', { key: 'ameblo:posts', format: 'rss' }],
  ['https://rssblog.ameba.jp/bob6262/atom.xml', { key: 'ameblo:posts', format: 'atom' }],
  ['https://rssblog.ameba.jp/bob6262/rss.html', { key: 'ameblo:posts', format: 'rdf' }],
  ['http://rssblog.ameba.jp/carol-retro/rss.html', { key: 'ameblo:posts', format: 'rdf' }],
  ['https://ameblo.jp/bob6262/rss20.xml', { key: 'ameblo:posts', format: 'rss' }],
  ['https://ameblo.jp/carol-retro/atom.xml', { key: 'ameblo:posts', format: 'atom' }],
  ['https://ameblo.jp/bob6262/rss.html', { key: 'ameblo:posts', format: 'rdf' }],
  ['http://ameblo.jp/bob6262/atom.xml', { key: 'ameblo:posts', format: 'atom' }],
  ['https://www.ameblo.jp/bob6262/rss20.xml', { key: 'ameblo:posts', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://ameblo.jp/bob6262/rss20.xml', 'https://rssblog.ameba.jp/bob6262/rss20.xml'],
  ['https://ameblo.jp/carol-retro/atom.xml', 'https://rssblog.ameba.jp/carol-retro/atom.xml'],
  ['https://ameblo.jp/bob6262/rss.html', 'https://rssblog.ameba.jp/bob6262/rss.html'],
  ['https://www.ameblo.jp/bob6262/rss20.xml', 'https://rssblog.ameba.jp/bob6262/rss20.xml'],
  ['http://ameblo.jp/bob6262/atom.xml', 'https://rssblog.ameba.jp/bob6262/atom.xml'],
  ['http://rssblog.ameba.jp/carol-retro/rss.html', 'https://rssblog.ameba.jp/carol-retro/rss.html'],
]

const feedMainUrls = [
  'https://rssblog.ameba.jp/bob6262/rss20.xml',
  'https://rssblog.ameba.jp/bob6262/atom.xml',
  'https://rssblog.ameba.jp/bob6262/rss.html',
]

const feedLeftAloneUrls = [
  'https://ameblo.jp/bob6262/entry-12345678901.html',
  'https://example.com/bob6262/rss.html',
]

const pageCases: Array<PageCase> = [
  [
    'https://ameblo.jp/shibuya',
    'blog',
    { host: 'ameblo.jp', username: 'shibuya', scheme: 'https' },
  ],
  [
    'https://ameblo.jp/shibuya/entry-12345678901.html',
    'blog',
    { host: 'ameblo.jp', username: 'shibuya', scheme: 'https' },
  ],
  [
    'https://ameblo.jp/s/embed/reblog-card/alice/entry-12345678901.html',
    'blog',
    { host: 'ameblo.jp', username: 'alice', entry: '12345678901', scheme: 'https' },
  ],
  [
    'https://ameblo.jp/p/embed/alice/image-12345678901-12345678901.html',
    'blog',
    { host: 'ameblo.jp', username: 'alice', image: '12345678901-12345678901', scheme: 'https' },
  ],
  [
    'https://www.ameblo.jp/shibuya',
    'blog',
    { host: 'www.ameblo.jp', username: 'shibuya', scheme: 'https' },
  ],
  [
    'https://ameblo.jp/Shibuya',
    'blog',
    { host: 'ameblo.jp', username: 'Shibuya', scheme: 'https' },
  ],
  ['http://ameblo.jp/shibuya', 'blog', { host: 'ameblo.jp', username: 'shibuya', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://ameblo.jp/P/Embed/alice/Image-12345678901-12345678901.html',
    'blog',
    { host: 'ameblo.jp', username: 'alice', image: '12345678901-12345678901', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://ameblo.jp',
  'https://ameblo.jp/',
  'https://example.com/shibuya/',
  'https://example.com',
  'not-a-url',
]

describe('ameblo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = ameblo.feeds.readUrl(value)

      expect(ameblo.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://ameblo.jp/bob6262/entry-12345678901.html'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://ameblo.jp/bob6262/'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page on rssblog.ameba.jp', () => {
      const value = 'https://rssblog.ameba.jp/bob6262/'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file', () => {
      const value = 'https://ameblo.jp/bob6262/rss.xml'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the ameba.jp apex', () => {
      const value = 'https://ameba.jp/bob6262/rss20.xml'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/bob6262/rss.html'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a blog on rssblog.ameba.jp', () => {
      const value = { username: 'bob6262' }
      const expected = 'https://rssblog.ameba.jp/bob6262/rss20.xml'

      expect(ameblo.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a blog on rssblog.ameba.jp', () => {
      const value = { username: 'bob6262' }
      const expected = 'https://rssblog.ameba.jp/bob6262/atom.xml'

      expect(ameblo.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RDF posts feed of a blog on rssblog.ameba.jp', () => {
      const value = { username: 'bob6262' }
      const expected = 'https://rssblog.ameba.jp/bob6262/rss.html'

      expect(ameblo.feeds.getFeedUrl('posts', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the feed on rssblog.ameba.jp from a blog page on ameblo.jp', () => {
      const value = 'https://ameblo.jp/bob6262/'
      const params = { username: 'bob6262' }
      const expected = 'https://rssblog.ameba.jp/bob6262/rss20.xml'
      const pageFeeds = ameblo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(ameblo.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS feed on rssblog.ameba.jp and on the host of the page', () => {
      const value = 'https://ameblo.jp/bob6262/'
      const params = { username: 'bob6262' }
      const expected: FeedSpellings = {
        uri: ['https://rssblog.ameba.jp/bob6262/rss20.xml', 'https://ameblo.jp/bob6262/rss20.xml'],
        hint: {
          key: 'ameblo:posts',
          format: 'rss',
        },
      }
      const pageFeeds = ameblo.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should keep the scheme and the www host of the page in the second spelling', () => {
      const value = 'http://www.ameblo.jp/bob6262/'
      const params = { username: 'bob6262' }
      const expected: FeedSpellings = {
        uri: [
          'https://rssblog.ameba.jp/bob6262/rss20.xml',
          'http://www.ameblo.jp/bob6262/rss20.xml',
        ],
        hint: {
          key: 'ameblo:posts',
          format: 'rss',
        },
      }
      const pageFeeds = ameblo.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = ameblo.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [ameblo])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = ameblo.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [ameblo])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [ameblo])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = ameblo.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(ameblo.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://ameblo.jp/S/embed/reblog-card/alice/entry-12345678901.html'
      const page = ameblo.pages.readUrl(value)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = ameblo.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should read the image of a blog without a profile image as a placeholder', () => {
      const value =
        'https://stat.profile.ameba.jp/profile_images/common/noimage_default.gif?cpd=200'
      const expected = 'placeholder'
      const key = ameblo.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should write a profile image as its square crop', () => {
      const value =
        'https://stat.profile.ameba.jp/profile_images/20191219/16/6e/Nh/j/o44805236p_1576738801201_mk6hy.jpg'
      const expected =
        'https://stat.profile.ameba.jp/profile_images/20191219/16/6e/Nh/j/o44805236p_1576738801201_mk6hy.jpg?cpd=200'

      expect(ameblo.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should write a crop of another size as the square crop', () => {
      const value =
        'https://stat.profile.ameba.jp/profile_images/20191219/16/6e/Nh/j/o44805236p_1576738801201_mk6hy.jpg?cpd=100'
      const expected =
        'https://stat.profile.ameba.jp/profile_images/20191219/16/6e/Nh/j/o44805236p_1576738801201_mk6hy.jpg?cpd=200'

      expect(ameblo.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
