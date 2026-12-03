import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedFormat } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { noticeable } from './noticeable.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.noticeable.news/feed.rss', { key: 'noticeable:posts', format: 'rss' }],
  ['https://acme.noticeable.news/feed.atom', { key: 'noticeable:posts', format: 'atom' }],
  ['https://example.noticeable.news/feed.json', { key: 'noticeable:posts', format: 'json' }],
  ['http://example.noticeable.news/feed.rss', { key: 'noticeable:posts', format: 'rss' }],
  [
    'https://example.noticeable.news/feed.rss?embed=true',
    { key: 'noticeable:posts', format: 'rss' },
  ],
  ['https://example.noticeable.news/releases.rss', { key: 'noticeable:label', format: 'rss' }],
  ['https://acme.noticeable.news/templates.atom', { key: 'noticeable:label', format: 'atom' }],
  ['https://example.noticeable.news/releases.json', { key: 'noticeable:label', format: 'json' }],
]

const feedPostsCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://example.noticeable.news/feed.rss'],
  ['atom', 'https://example.noticeable.news/feed.atom'],
  ['json', 'https://example.noticeable.news/feed.json'],
]

const feedLabelCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://example.noticeable.news/bug-fix.rss'],
  ['atom', 'https://example.noticeable.news/bug-fix.atom'],
  ['json', 'https://example.noticeable.news/bug-fix.json'],
]

const feedCustomDomainCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://changelog.example.com/feed.rss'],
  ['atom', 'https://changelog.example.com/feed.atom'],
  ['json', 'https://changelog.example.com/feed.json'],
]

const feedMainUrls = [
  'https://example.noticeable.news/feed.rss',
  'https://acme.noticeable.news/feed.atom',
  'https://example.noticeable.news/feed.json',
  'http://example.noticeable.news/feed.rss',
  'https://example.noticeable.news/feed.rss?embed=true',
  'https://example.noticeable.news/releases.rss',
  'https://acme.noticeable.news/templates.atom',
  'https://example.noticeable.news/releases.json',
]

const feedLeftAloneUrls = [
  'https://example.noticeable.news/labels/releases',
  'https://changelog.example.com/feed.rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.noticeable.news/labels/bug-fix',
    'label',
    { newspage: 'example', domain: 'noticeable.news', label: 'bug-fix', scheme: 'https' },
  ],
  [
    'https://example.noticeable.news/',
    'newspage',
    { newspage: 'example', domain: 'noticeable.news', scheme: 'https' },
  ],
  [
    'https://example.noticeable.news/publications/a-post',
    'newspage',
    {
      newspage: 'example',
      domain: 'noticeable.news',
      scheme: 'https',
    },
  ],
  [
    'https://example.noticeable.news/labels/api,bug-fix',
    'newspage',
    { newspage: 'example', domain: 'noticeable.news', scheme: 'https' },
  ],
  [
    'https://example.noticeable.news/labels/',
    'newspage',
    { newspage: 'example', domain: 'noticeable.news', scheme: 'https' },
  ],
  ['https://noticeable.news/', 'platform', { host: 'noticeable.news', scheme: 'https' }],
  ['https://www.noticeable.news/', 'platform', { host: 'www.noticeable.news', scheme: 'https' }],
  [
    'https://news.example.noticeable.news/',
    'platform',
    { host: 'news.example.noticeable.news', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.noticeable.news/labels/bug-fix/',
    'label',
    { newspage: 'example', domain: 'noticeable.news', label: 'bug-fix', scheme: 'https' },
  ],
  [
    'https://example.noticeable.news/Labels/bug-fix',
    'label',
    { newspage: 'example', domain: 'noticeable.news', label: 'bug-fix', scheme: 'https' },
  ],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://changelog.example.com/',
    'newspage',
    { scheme: 'https', host: 'changelog.example.com' },
  ],
  [
    'https://changelog.example.com/labels/bug-fix',
    'label',
    { label: 'bug-fix', scheme: 'https', host: 'changelog.example.com' },
  ],
  [
    'https://changelog.example.com/labels/api,bug-fix',
    'newspage',
    { scheme: 'https', host: 'changelog.example.com' },
  ],
]

const refusedPageValues: Array<string> = ['https://changelog.example.com/', 'not-a-url']

describe('noticeable', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = noticeable.feeds.readUrl(value)

      expect(noticeable.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a label page', () => {
      const value = 'https://example.noticeable.news/labels/releases'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a publication page', () => {
      const value = 'https://example.noticeable.news/publications/new-billing-api'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the newspage home', () => {
      const value = 'https://example.noticeable.news/'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name with another extension', () => {
      const value = 'https://example.noticeable.news/feed.xml'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a label feed name below the labels path', () => {
      const value = 'https://example.noticeable.news/labels/releases.rss'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://noticeable.news/feed.rss'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.noticeable.news/feed.rss'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://news.example.noticeable.news/feed.rss'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under another Noticeable domain', () => {
      const value = 'https://example.noticeable.io/feed.rss'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://changelog.example.com/feed.rss'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a label feed of labels joined by a comma', () => {
      const value = 'https://example.noticeable.news/releases,fixes.rss'

      expect(noticeable.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedPostsCases)(
      'should build the %s posts feed of the newspage a label page is on',
      (format, expected) => {
        const value = 'https://example.noticeable.news/labels/bug-fix'
        const params = {}
        const pageFeeds = noticeable.feeds.forSite(value)

        expect(pageFeeds?.getFeedUrl('posts', { values: params, format })).toBe(expected)
      },
    )

    it.each(feedLabelCases)('should build the %s feed of a label', (format, expected) => {
      const value = 'https://example.noticeable.news/labels/bug-fix'
      const params = { label: 'bug-fix' }
      const pageFeeds = noticeable.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('label', { values: params, format })).toBe(expected)
    })

    it.each(feedCustomDomainCases)(
      'should build the %s posts feed of a newspage on a custom domain',
      (format, expected) => {
        const value = 'https://changelog.example.com/'
        const params = {}
        const pageFeeds = noticeable.feeds.forSite(value)

        expect(pageFeeds?.getFeedUrl('posts', { values: params, format })).toBe(expected)
      },
    )

    it('should encode a space in a label', () => {
      const value = 'https://example.noticeable.news/'
      const params = { label: 'new features' }
      const expected = 'https://example.noticeable.news/new%20features.rss'
      const pageFeeds = noticeable.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('label', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http newspage', () => {
      const value = 'http://example.noticeable.news/'
      const params = {}
      const expected = 'http://example.noticeable.news/feed.atom'
      const pageFeeds = noticeable.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the label feed without a label', () => {
      const value = 'https://example.noticeable.news/'
      const params = {}
      const pageFeeds = noticeable.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('label', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(noticeable.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return no page for an invalid URL', () => {
      const value = 'not-a-url'

      expect(noticeable.feeds.forSite(value)).toBeUndefined()
    })

    it('should return undefined for the label feed of labels joined by a comma', () => {
      const value = 'https://example.noticeable.news/'
      const params = { label: 'releases,fixes' }
      const pageFeeds = noticeable.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('label', { values: params, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a label with its hint', () => {
      const value = 'https://example.noticeable.news/labels/bug-fix'
      const params = { label: 'bug-fix' }
      const expected: FeedEntry = {
        uri: 'https://example.noticeable.news/bug-fix.atom',
        hint: { key: 'noticeable:label', format: 'atom' },
      }
      const pageFeeds = noticeable.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('label', { values: params, format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = noticeable.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [noticeable])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [noticeable])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = noticeable.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(noticeable.pages.readUrl(value)).toBeUndefined()
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = noticeable.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.noticeable.news/Labels/bug-fix'
      const page = noticeable.pages.readUrl(value)

      expect(page?.key).toBe('label')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = noticeable.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
