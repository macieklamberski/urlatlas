import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedFormat } from '../../types.js'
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
  'http://example.noticeable.news/feed.rss',
  'https://example.noticeable.news/feed.rss?embed=true',
]

const feedLeftAloneUrls = [
  'https://example.noticeable.news/labels/releases',
  'https://changelog.example.com/feed.rss',
]

describe('noticeable', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(noticeable, [value, expected], false)
    })

    it('should return undefined for a label page', () => {
      const value = 'https://example.noticeable.news/labels/releases'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a publication page', () => {
      const value = 'https://example.noticeable.news/publications/new-billing-api'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the newspage home', () => {
      const value = 'https://example.noticeable.news/'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name with another extension', () => {
      const value = 'https://example.noticeable.news/feed.xml'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a label feed name below the labels path', () => {
      const value = 'https://example.noticeable.news/labels/releases.rss'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://noticeable.news/feed.rss'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.noticeable.news/feed.rss'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://news.example.noticeable.news/feed.rss'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under another Noticeable domain', () => {
      const value = 'https://example.noticeable.io/feed.rss'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://changelog.example.com/feed.rss'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a label feed of labels joined by a comma', () => {
      const value = 'https://example.noticeable.news/releases,fixes.rss'

      expect(noticeable.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedPostsCases)(
      'should build the %s posts feed of the newspage a label page is on',
      (format, expected) => {
        const value = 'https://example.noticeable.news/labels/bug-fix'
        const params = {}
        const pageFeeds = noticeable.forSite(value)

        expect(pageFeeds?.getFeedUrl('posts', { values: params, format })).toBe(expected)
      },
    )

    it.each(feedLabelCases)('should build the %s feed of a label', (format, expected) => {
      const value = 'https://example.noticeable.news/labels/bug-fix'
      const params = { label: 'bug-fix' }
      const pageFeeds = noticeable.forSite(value)

      expect(pageFeeds?.getFeedUrl('label', { values: params, format })).toBe(expected)
    })

    it.each(feedCustomDomainCases)(
      'should build the %s posts feed of a newspage on a custom domain',
      (format, expected) => {
        const value = 'https://changelog.example.com/'
        const params = {}
        const pageFeeds = noticeable.forSite(value)

        expect(pageFeeds?.getFeedUrl('posts', { values: params, format })).toBe(expected)
      },
    )

    it('should keep the scheme of an http newspage', () => {
      const value = 'http://example.noticeable.news/'
      const params = {}
      const expected = 'http://example.noticeable.news/feed.atom'
      const pageFeeds = noticeable.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the label feed of labels joined by a comma', () => {
      const value = 'https://example.noticeable.news/'
      const params = { label: 'releases,fixes' }
      const pageFeeds = noticeable.forSite(value)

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
      const pageFeeds = noticeable.forSite(value)

      expect(pageFeeds?.getFeedEntry('label', { values: params, format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(noticeable, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(noticeable.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
