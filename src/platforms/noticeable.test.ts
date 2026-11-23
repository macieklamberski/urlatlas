import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedFormat } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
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

const feedLeftAloneUrls = [
  'https://example.noticeable.news/feed.rss',
  'https://acme.noticeable.news/feed.atom',
  'https://example.noticeable.news/feed.json',
  'http://example.noticeable.news/feed.rss',
  'https://example.noticeable.news/feed.rss?embed=true',
  'https://example.noticeable.news/releases.rss',
  'https://acme.noticeable.news/templates.atom',
  'https://example.noticeable.news/releases.json',
  'https://example.noticeable.news/labels/releases',
  'https://changelog.example.com/feed.rss',
]

describe('noticeable', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(noticeable.feeds.getFeedHint(value)).toEqual(expected)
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
        const pageFeeds = noticeable.feeds.forUrl(value)

        expect(pageFeeds?.getFeedUrl('posts', params, format)).toBe(expected)
      },
    )

    it.each(feedLabelCases)('should build the %s feed of a label', (format, expected) => {
      const value = 'https://example.noticeable.news/labels/bug-fix'
      const params = { label: 'bug-fix' }
      const pageFeeds = noticeable.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('label', params, format)).toBe(expected)
    })

    it.each(feedCustomDomainCases)(
      'should build the %s posts feed of a newspage on a custom domain',
      (format, expected) => {
        const value = 'https://changelog.example.com/'
        const params = {}
        const pageFeeds = noticeable.feeds.forUrl(value)

        expect(pageFeeds?.getFeedUrl('posts', params, format)).toBe(expected)
      },
    )

    it('should encode a space in a label', () => {
      const value = 'https://example.noticeable.news/'
      const params = { label: 'new features' }
      const expected = 'https://example.noticeable.news/new%20features.rss'
      const pageFeeds = noticeable.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('label', params, 'rss')).toBe(expected)
    })

    it('should keep the scheme of an http newspage', () => {
      const value = 'http://example.noticeable.news/'
      const params = {}
      const expected = 'http://example.noticeable.news/feed.atom'
      const pageFeeds = noticeable.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
    })

    it('should return undefined for the label feed without a label', () => {
      const value = 'https://example.noticeable.news/'
      const params = {}
      const pageFeeds = noticeable.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('label', params, 'rss')).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(noticeable.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })

    it('should return no page for an invalid URL', () => {
      const value = 'not-a-url'

      expect(noticeable.feeds.forUrl(value)).toBeUndefined()
    })

    it('should return undefined for the label feed of labels joined by a comma', () => {
      const value = 'https://example.noticeable.news/'
      const params = { label: 'releases,fixes' }
      const pageFeeds = noticeable.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('label', params, 'rss')).toBeUndefined()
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
      const pageFeeds = noticeable.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('label', params, 'atom')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [noticeable])).toBeUndefined()
    })
  })
})
