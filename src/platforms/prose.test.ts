import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { prose } from './prose.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.prose.sh/rss', { key: 'prose:blog' }],
  ['http://alice.prose.sh/rss', { key: 'prose:blog' }],
  ['https://alice.prose.sh/atom', { key: 'prose:blog' }],
  ['https://alice.prose.sh/rss.xml', { key: 'prose:blog' }],
  ['https://alice.prose.sh/feed.xml', { key: 'prose:blog' }],
  ['https://alice.prose.sh/atom.xml', { key: 'prose:blog' }],
  ['https://www.prose.sh/rss', { key: 'prose:blog' }],
  ['https://alice.prose.sh/rss?tag=go', { key: 'prose:tag' }],
  ['https://alice.prose.sh/atom?tag=go', { key: 'prose:tag' }],
  ['https://alice.prose.sh/rss.xml?tag=go', { key: 'prose:tag' }],
  ['https://alice.prose.sh/feed.xml?tag=go', { key: 'prose:tag' }],
  ['https://alice.prose.sh/atom.xml?tag=go', { key: 'prose:tag' }],
  ['https://prose.sh/rss', { key: 'prose:discovery' }],
  ['https://prose.sh/rss.atom', { key: 'prose:discovery' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.prose.sh/rss/?tag=go', { key: 'prose:tag' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.prose.sh/atom', 'https://alice.prose.sh/rss'],
  ['https://alice.prose.sh/rss.xml', 'https://alice.prose.sh/rss'],
  ['https://alice.prose.sh/feed.xml', 'https://alice.prose.sh/rss'],
  ['https://alice.prose.sh/atom.xml', 'https://alice.prose.sh/rss'],
  ['http://alice.prose.sh/atom', 'http://alice.prose.sh/rss'],
  ['https://www.prose.sh/atom', 'https://www.prose.sh/rss'],
  ['https://alice.prose.sh/atom?tag=go', 'https://alice.prose.sh/rss?tag=go'],
  ['https://alice.prose.sh/rss.xml?tag=go', 'https://alice.prose.sh/rss?tag=go'],
  ['https://alice.prose.sh/feed.xml?tag=go', 'https://alice.prose.sh/rss?tag=go'],
  ['https://alice.prose.sh/atom.xml?tag=go', 'https://alice.prose.sh/rss?tag=go'],
  ['https://prose.sh/rss.atom', 'https://prose.sh/rss'],
  ['http://prose.sh/rss', 'https://prose.sh/rss'],
  ['http://prose.sh/rss.atom', 'https://prose.sh/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.prose.sh/rss/?tag=go', 'https://alice.prose.sh/rss?tag=go'],
]

const feedMainUrls = [
  'https://alice.prose.sh/rss',
  'http://alice.prose.sh/rss',
  'https://alice.prose.sh/rss?tag=go',
  'https://prose.sh/rss',
]

const feedLeftAloneUrls = [
  'https://alice.prose.sh/some-article-slug',
  'https://alice.example.com/atom',
]

const pageCases: Array<PageCase> = [
  ['https://prose.sh/', 'home', {}],
  [
    'https://example.prose.sh/?tag=go',
    'tag',
    { username: 'example', domain: 'prose.sh', tag: 'go', scheme: 'https' },
  ],
  [
    'https://example.prose.sh/',
    'blog',
    { username: 'example', domain: 'prose.sh', scheme: 'https' },
  ],
  ['https://alice.prose.sh', 'blog', { username: 'alice', domain: 'prose.sh', scheme: 'https' }],
  ['https://prose.sh', 'home', {}],
  ['https://www.prose.sh', 'blog', { username: 'www', domain: 'prose.sh', scheme: 'https' }],
  [
    'https://alice.prose.sh/some-article-slug',
    'blog',
    { username: 'alice', domain: 'prose.sh', scheme: 'https' },
  ],
  [
    'https://alice.prose.sh/?tag=announcement',
    'tag',
    { username: 'alice', domain: 'prose.sh', tag: 'announcement', scheme: 'https' },
  ],
  ['http://alice.prose.sh/', 'blog', { username: 'alice', domain: 'prose.sh', scheme: 'http' }],
  ['https://www.prose.sh/', 'blog', { username: 'www', domain: 'prose.sh', scheme: 'https' }],
  [
    'https://www.prose.sh/some-article-slug',
    'blog',
    { username: 'www', domain: 'prose.sh', scheme: 'https' },
  ],
  [
    'https://alice.prose.sh/atom',
    'blog',
    { username: 'alice', domain: 'prose.sh', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.example.prose.sh/',
  'https://example.com/',
  'https://blog.example.prose.sh',
  'https://example.com',
  'not-a-url',
]

describe('prose', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = prose.feeds.readUrl(value)

      expect(prose.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog post page', () => {
      const value = 'https://alice.prose.sh/some-article-slug'

      expect(prose.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://alice.prose.sh/'

      expect(prose.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the discovery home page', () => {
      const value = 'https://prose.sh/'

      expect(prose.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed spelling on the apex', () => {
      const value = 'https://prose.sh/atom'

      expect(prose.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the discovery feed spelling on a blog', () => {
      const value = 'https://alice.prose.sh/rss.atom'

      expect(prose.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.prose.sh/rss'

      expect(prose.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://alice.example.com/rss'

      expect(prose.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(prose.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the discovery feed', () => {
      const expected = 'https://prose.sh/rss'

      expect(prose.feeds.getFeedUrl('discovery')).toBe(expected)
    })

    it('should build the feed of the blog a page is on', () => {
      const value = 'https://alice.prose.sh/some-article-slug'
      const expected = 'https://alice.prose.sh/rss'
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.prose.sh/'
      const expected = 'http://alice.prose.sh/rss'
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the feed of the blog of the user named www', () => {
      const value = 'https://www.prose.sh/'
      const expected = 'https://www.prose.sh/rss'
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://alice.prose.sh/?tag=go'
      const params = { tag: 'go' }
      const expected = 'https://alice.prose.sh/rss?tag=go'
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = 'https://alice.prose.sh/'
      const params = { tag: 'go lang' }
      const expected = 'https://alice.prose.sh/rss?tag=go%20lang'
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should encode an ampersand in a tag', () => {
      const value = 'https://alice.prose.sh/'
      const params = { tag: 'c&c' }
      const expected = 'https://alice.prose.sh/rss?tag=c%26c'
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.prose.sh/'
      const params = {}
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBeUndefined()
    })

    it('should return undefined for the blog feed without a page', () => {
      expect(prose.feeds.getFeedUrl('blog')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the discovery feed at rss and at rss.atom', () => {
      const expected: FeedSpellings = {
        uri: ['https://prose.sh/rss', 'https://prose.sh/rss.atom'],
        hint: { key: 'prose:discovery' },
      }

      expect(prose.feeds.getFeedSpellings('discovery')).toEqual(expected)
    })

    it('should return the blog feed under its five spellings', () => {
      const value = 'https://alice.prose.sh/some-article-slug'
      const expected: FeedSpellings = {
        uri: [
          'https://alice.prose.sh/rss',
          'https://alice.prose.sh/atom',
          'https://alice.prose.sh/rss.xml',
          'https://alice.prose.sh/feed.xml',
          'https://alice.prose.sh/atom.xml',
        ],
        hint: { key: 'prose:blog' },
      }
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('blog')).toEqual(expected)
    })

    it('should return the tag feed under its five spellings', () => {
      const value = 'https://alice.prose.sh/?tag=go'
      const params = { tag: 'go' }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.prose.sh/rss?tag=go',
          'https://alice.prose.sh/atom?tag=go',
          'https://alice.prose.sh/rss.xml?tag=go',
          'https://alice.prose.sh/feed.xml?tag=go',
          'https://alice.prose.sh/atom.xml?tag=go',
        ],
        hint: { key: 'prose:tag' },
      }
      const pageFeeds = prose.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('tag', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = prose.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [prose])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = prose.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [prose])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [prose])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [prose])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = prose.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(prose.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.prose.sh/?Tag=go'
      const page = prose.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
