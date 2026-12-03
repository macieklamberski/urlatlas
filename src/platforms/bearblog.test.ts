import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bearblog } from './bearblog.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bearblog.dev/discover/feed/', { key: 'bearblog:discover', format: 'atom' }],
  ['https://bearblog.dev/discover/feed/?type=rss', { key: 'bearblog:discover', format: 'rss' }],
  ['https://bearblog.dev/discover/feed/?newest=True', { key: 'bearblog:discover', format: 'atom' }],
  ['https://alice.bearblog.dev/feed/?q=psychology', { key: 'bearblog:tag', format: 'atom' }],
  [
    'https://alice.bearblog.dev/feed/?type=rss&q=psychology',
    { key: 'bearblog:tag', format: 'rss' },
  ],
  ['https://alice.bearblog.dev/feed/?q=bearblog&type=rss', { key: 'bearblog:tag', format: 'rss' }],
  ['https://example.bearblog.dev/atom/?q=example', { key: 'bearblog:tag', format: 'atom' }],
  ['https://example.bearblog.dev/atom.xml?q=example', { key: 'bearblog:tag', format: 'atom' }],
  ['https://example.bearblog.dev/feed.xml?q=example', { key: 'bearblog:tag', format: 'atom' }],
  ['https://example.bearblog.dev/index.xml?q=example', { key: 'bearblog:tag', format: 'atom' }],
  ['http://example.bearblog.dev/rss/?q=example', { key: 'bearblog:tag', format: 'rss' }],
  ['https://example.bearblog.dev/rss.xml?q=example', { key: 'bearblog:tag', format: 'rss' }],
  ['https://alice.bearblog.dev/feed/', { key: 'bearblog:posts', format: 'atom' }],
  ['http://bob.bearblog.dev/feed/', { key: 'bearblog:posts', format: 'atom' }],
  ['https://alice.bearblog.dev/feed/?type=rss', { key: 'bearblog:posts', format: 'rss' }],
  ['https://alice.bearblog.dev/atom/', { key: 'bearblog:posts', format: 'atom' }],
  ['https://alice.bearblog.dev/atom.xml', { key: 'bearblog:posts', format: 'atom' }],
  ['https://alice.bearblog.dev/feed.xml', { key: 'bearblog:posts', format: 'atom' }],
  ['https://alice.bearblog.dev/index.xml', { key: 'bearblog:posts', format: 'atom' }],
  ['https://alice.bearblog.dev/rss/', { key: 'bearblog:posts', format: 'rss' }],
  ['https://alice.bearblog.dev/rss.xml', { key: 'bearblog:posts', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://alice.bearblog.dev/feed/?q=bearblog&type=rss',
    'https://alice.bearblog.dev/feed/?type=rss&q=bearblog',
  ],
  ['http://bearblog.dev/discover/feed/', 'https://bearblog.dev/discover/feed/'],
  ['https://alice.bearblog.dev/atom/', 'https://alice.bearblog.dev/feed/'],
  ['https://alice.bearblog.dev/atom.xml', 'https://alice.bearblog.dev/feed/'],
  ['https://alice.bearblog.dev/feed.xml', 'https://alice.bearblog.dev/feed/'],
  ['https://alice.bearblog.dev/index.xml', 'https://alice.bearblog.dev/feed/'],
  ['http://alice.bearblog.dev/atom.xml', 'http://alice.bearblog.dev/feed/'],
  ['https://alice.bearblog.dev/rss/', 'https://alice.bearblog.dev/feed/?type=rss'],
  ['https://alice.bearblog.dev/rss.xml', 'https://alice.bearblog.dev/feed/?type=rss'],
  ['https://example.bearblog.dev/atom/?q=example', 'https://example.bearblog.dev/feed/?q=example'],
  [
    'https://example.bearblog.dev/atom.xml?q=example',
    'https://example.bearblog.dev/feed/?q=example',
  ],
  [
    'https://example.bearblog.dev/feed.xml?q=example',
    'https://example.bearblog.dev/feed/?q=example',
  ],
  [
    'https://example.bearblog.dev/index.xml?q=example',
    'https://example.bearblog.dev/feed/?q=example',
  ],
  [
    'http://example.bearblog.dev/rss/?q=example',
    'http://example.bearblog.dev/feed/?type=rss&q=example',
  ],
  [
    'https://example.bearblog.dev/rss.xml?q=example',
    'https://example.bearblog.dev/feed/?type=rss&q=example',
  ],
  [
    'https://alice.bearblog.dev/feed/?type=rss&q=psychology',
    'https://alice.bearblog.dev/feed/?type=rss&q=psychology',
  ],
]

const feedMainUrls = [
  'https://bearblog.dev/discover/feed/',
  'https://bearblog.dev/discover/feed/?type=rss',
  'https://bearblog.dev/discover/feed/?newest=True',
  'https://alice.bearblog.dev/feed/',
  'http://bob.bearblog.dev/feed/',
  'https://alice.bearblog.dev/feed/?type=rss',
  'https://alice.bearblog.dev/feed/?q=psychology',
]

const feedLeftAloneUrls = ['https://bob.bearblog.dev/blog/', 'https://example.com/feed/']

const pageCases: Array<PageCase> = [
  ['https://bearblog.dev/', 'discover', {}],
  ['https://bob.bearblog.dev/', 'blog', { blog: 'bob', domain: 'bearblog.dev', scheme: 'https' }],
  [
    'https://bob.bearblog.dev/blog/?q=python',
    'blog',
    { blog: 'bob', domain: 'bearblog.dev', tag: 'python', scheme: 'https' },
  ],
  [
    'https://alice.bearblog.dev',
    'blog',
    { blog: 'alice', domain: 'bearblog.dev', scheme: 'https' },
  ],
  ['https://bearblog.dev', 'discover', {}],
  ['http://alice.bearblog.dev/', 'blog', { blog: 'alice', domain: 'bearblog.dev', scheme: 'http' }],
  [
    'https://alice.bearblog.dev/some-article-slug',
    'blog',
    { blog: 'alice', domain: 'bearblog.dev', scheme: 'https' },
  ],
  [
    'https://alice.bearblog.dev/blog/?q=tips',
    'blog',
    { blog: 'alice', domain: 'bearblog.dev', tag: 'tips', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [['https://www.bearblog.dev', 'discover', {}]]

const refusedPageValues: Array<string> = [
  'https://www.alice.bearblog.dev',
  'https://example.com/',
  'https://blog.example.bearblog.dev',
  'https://example.com',
  'not-a-url',
]

describe('bearblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bearblog.feeds.readUrl(value)

      expect(bearblog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://bob.bearblog.dev/blog/'

      expect(bearblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://bob.bearblog.dev/blog/?q=python'

      expect(bearblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the discover page', () => {
      const value = 'https://bearblog.dev/discover/'

      expect(bearblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://bearblog.dev/feed/'

      expect(bearblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the discover feed path on a blog host', () => {
      const value = 'https://alice.bearblog.dev/discover/feed/'

      expect(bearblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.bearblog.dev/feed/'

      expect(bearblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/feed/'

      expect(bearblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the discover feed path on another host', () => {
      const value = 'https://example.com/discover/feed/'

      expect(bearblog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom discover feed without a page', () => {
      const value = {}
      const expected = 'https://bearblog.dev/discover/feed/'

      expect(bearblog.feeds.getFeedUrl('discover', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS discover feed without a page', () => {
      const value = {}
      const expected = 'https://bearblog.dev/discover/feed/?type=rss'

      expect(bearblog.feeds.getFeedUrl('discover', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of the blog a page is on', () => {
      const value = 'https://alice.bearblog.dev/blog/'
      const params = {}
      const expected = 'https://alice.bearblog.dev/feed/'
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS posts feed of a blog', () => {
      const value = 'https://alice.bearblog.dev/blog/'
      const params = {}
      const expected = 'https://alice.bearblog.dev/feed/?type=rss'
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a tag', () => {
      const value = 'https://alice.bearblog.dev/blog/?q=psychology'
      const params = { tag: 'psychology' }
      const expected = 'https://alice.bearblog.dev/feed/?q=psychology'
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tag with its query sorted by name', () => {
      const value = 'https://alice.bearblog.dev/blog/?q=psychology'
      const params = { tag: 'psychology' }
      const expected = 'https://alice.bearblog.dev/feed/?type=rss&q=psychology'
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should encode a plus, a space and an ampersand in a tag', () => {
      const value = 'https://alice.bearblog.dev/blog/'
      const params = { tag: 'c++ & rust' }
      const expected = 'https://alice.bearblog.dev/feed/?q=c%2B%2B%20%26%20rust'
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.bearblog.dev/'
      const params = {}
      const expected = 'http://alice.bearblog.dev/feed/'
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.bearblog.dev/'
      const params = {}
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(bearblog.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the Atom posts feed under its five paths', () => {
      const value = 'https://alice.bearblog.dev/'
      const params = {}
      const expected: FeedSpellings = {
        uri: [
          'https://alice.bearblog.dev/feed/',
          'https://alice.bearblog.dev/atom/',
          'https://alice.bearblog.dev/atom.xml',
          'https://alice.bearblog.dev/feed.xml',
          'https://alice.bearblog.dev/index.xml',
        ],
        hint: { key: 'bearblog:posts', format: 'atom' },
      }
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return the RSS posts feed under its three paths', () => {
      const value = 'https://alice.bearblog.dev/'
      const params = {}
      const expected: FeedSpellings = {
        uri: [
          'https://alice.bearblog.dev/feed/?type=rss',
          'https://alice.bearblog.dev/rss/',
          'https://alice.bearblog.dev/rss.xml',
        ],
        hint: { key: 'bearblog:posts', format: 'rss' },
      }
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the RSS tag feed under its three paths', () => {
      const value = 'https://alice.bearblog.dev/'
      const params = { tag: 'example' }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.bearblog.dev/feed/?type=rss&q=example',
          'https://alice.bearblog.dev/rss/?q=example',
          'https://alice.bearblog.dev/rss.xml?q=example',
        ],
        hint: { key: 'bearblog:tag', format: 'rss' },
      }
      const pageFeeds = bearblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('tag', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = bearblog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bearblog])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = bearblog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bearblog])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [bearblog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bearblog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bearblog.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word', () => {
      const value = 'https://bob.bearblog.dev/blog/?Q=python'
      const page = bearblog.pages.readUrl(value)

      expect(page?.key).toBe('blog')
      expect(page?.values).toEqual({
        blog: 'bob',
        domain: 'bearblog.dev',
        tag: 'python',
        scheme: 'https',
      })
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = bearblog.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
