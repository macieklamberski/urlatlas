import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { medium } from './medium.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://medium.com/feed/@carol', { key: 'medium:posts' }],
  ['https://medium.com/@alice.example/feed', { key: 'medium:posts' }],
  ['https://medium.com/feed/@carol?source=rss', { key: 'medium:posts' }],
  ['https://medium.com/feed/tag/fake-news', { key: 'medium:tag' }],
  ['https://medium.com/feed/example-weekly/tagged/machine-learning', { key: 'medium:tagged' }],
  ['https://example-press.medium.com/feed/tagged/poetry', { key: 'medium:tagged' }],
  ['http://example-press.medium.com/feed/tagged/poetry', { key: 'medium:tagged' }],
  ['https://medium.com/feed/example-weekly', { key: 'medium:publication' }],
  ['https://example-press.medium.com/feed', { key: 'medium:publication' }],
  ['http://example-press.medium.com/feed', { key: 'medium:publication' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.medium.com/feed/@dave', { key: 'medium:posts' }],
  ['https://www.medium.com/@carol/feed', { key: 'medium:posts' }],
  ['https://www.medium.com/feed/tag/fake-news', { key: 'medium:tag' }],
  ['https://www.medium.com/feed/example-weekly', { key: 'medium:publication' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://medium.com/feed/@carol', 'https://medium.com/@carol/feed'],
  ['http://medium.com/feed/@carol', 'http://medium.com/@carol/feed'],
  ['https://medium.com/feed/@alice.example', 'https://medium.com/@alice.example/feed'],
  ['https://medium.com/feed/@Carol', 'https://medium.com/@Carol/feed'],
  ['https://medium.com/feed/@carol?source=rss', 'https://medium.com/@carol/feed?source=rss'],
  ['https://medium.com/feed/@carol#top', 'https://medium.com/@carol/feed#top'],
  ['http://medium.com/@carol/feed', 'http://medium.com/@carol/feed'],
  ['http://medium.com/feed/tag/fake-news', 'http://medium.com/feed/tag/fake-news'],
  [
    'http://medium.com/feed/example-weekly/tagged/machine-learning',
    'http://medium.com/feed/example-weekly/tagged/machine-learning',
  ],
  ['http://medium.com/feed/example-weekly', 'http://medium.com/feed/example-weekly'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.medium.com/feed/@carol', 'https://medium.com/@carol/feed'],
  ['http://www.medium.com/feed/@carol', 'http://medium.com/@carol/feed'],
  ['https://www.medium.com/@carol/feed', 'https://medium.com/@carol/feed'],
  ['http://www.medium.com/@carol/feed?source=rss', 'http://medium.com/@carol/feed?source=rss'],
  ['https://www.medium.com/feed/tag/fake-news', 'https://medium.com/feed/tag/fake-news'],
  [
    'https://www.medium.com/feed/example-weekly/tagged/machine-learning',
    'https://medium.com/feed/example-weekly/tagged/machine-learning',
  ],
  ['https://www.medium.com/feed/example-weekly', 'https://medium.com/feed/example-weekly'],
  [
    'https://www.medium.com/feed/example-weekly?source=rss',
    'https://medium.com/feed/example-weekly?source=rss',
  ],
]

const feedLeftAloneUrls = [
  'http://www.medium.com/@alice/feed/',
  'https://example-press.medium.com/feed/',
]

const feedMainUrls: Array<string> = [
  'https://medium.com/@carol/feed?source=rss',
  'https://medium.com/feed/tag/fake-news?source=rss',
  'https://medium.com/feed/example-weekly/tagged/machine-learning?source=rss',
  'https://medium.com/feed/example-weekly?source=rss',
]

const tenantFeedUrls: Array<string> = [
  'https://example-press.medium.com/feed',
  'http://example-press.medium.com/feed',
  'https://example-press.medium.com/feed?source=rss',
  'https://example-press.medium.com/feed/tagged/poetry',
  'http://example-press.medium.com/feed/tagged/poetry',
  'https://example-press.medium.com/feed/tagged/poetry?source=rss',
]

const feedTrailingSlashUrls: Array<string> = [
  'https://medium.com/@carol/feed/',
  'https://medium.com/feed/@carol/',
  'http://www.medium.com/feed/@carol/',
  'https://medium.com/feed/tag/fake-news/',
  'https://medium.com/feed/example-weekly/tagged/machine-learning/',
  'https://medium.com/feed/example-weekly/',
  'https://example-press.medium.com/feed/',
  'https://example-press.medium.com/feed/tagged/poetry/',
]

const feedPageUrls: Array<string> = [
  'https://medium.com/@carol',
  'http://www.medium.com/@carol',
  'https://medium.com/@carol/some-article',
  'https://medium.com/tag/fake-news',
  'https://medium.com/example-weekly',
  'https://medium.com/example-weekly/tagged/machine-learning',
  'http://example-press.medium.com/some-article',
  'https://example-press.medium.com/tagged/poetry',
]

describe('medium', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(medium, [value, expected], false)
    })

    it('should return the posts hint and not the publication hint for a feed under an @ name', () => {
      const value = 'https://medium.com/feed/@carol'
      const expected: FeedHint = { key: 'medium:posts' }

      expect(medium.getFeedHint(value)).toEqual(expected)
    })

    it('should return the publication hint for a publication named like a route word', () => {
      const value = 'https://medium.com/feed/tag'
      const expected: FeedHint = { key: 'medium:publication' }

      expect(medium.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://medium.com/@carol'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://medium.com/tag/fake-news'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a publication page', () => {
      const value = 'https://medium.com/example-weekly'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subdomain page', () => {
      const value = 'https://example-press.medium.com/some-article'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subdomain tagged page', () => {
      const value = 'https://example-press.medium.com/tagged/poetry'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the bare feed path on medium.com', () => {
      const value = 'https://medium.com/feed'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path under a user feed', () => {
      const value = 'https://medium.com/feed/@carol/latest'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed on a subdomain', () => {
      const value = 'https://example-press.medium.com/feed/@carol'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.b.medium.com/feed'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/feed'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on another host', () => {
      const value = 'https://example.com/feed/@carol'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a string that is no URL', () => {
      const value = 'not-a-url'

      expect(medium.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(medium, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a user', () => {
      const value = { username: 'carol' }
      const expected = 'https://medium.com/@carol/feed'

      expect(medium.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'fake-news' }
      const expected = 'https://medium.com/feed/tag/fake-news'

      expect(medium.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag in a publication', () => {
      const value = {
        publication: 'example-weekly',
        tag: 'machine-learning',
      }
      const expected = 'https://medium.com/feed/example-weekly/tagged/machine-learning'

      expect(medium.getFeedUrl('tagged', { values: value })).toBe(expected)
    })

    it('should build the feed of a publication', () => {
      const value = { publication: 'example-weekly' }
      const expected = 'https://medium.com/feed/example-weekly'

      expect(medium.getFeedUrl('publication', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a user with its hint', () => {
      const value = { username: 'carol' }
      const expected: FeedEntry = {
        uri: 'https://medium.com/@carol/feed',
        hint: { key: 'medium:posts' },
      }

      expect(medium.getFeedEntry('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return both spellings of a user feed, the main URL first', () => {
      const value = { username: 'carol' }
      const expected: FeedSpellings = {
        uri: ['https://medium.com/@carol/feed', 'https://medium.com/feed/@carol'],
        hint: { key: 'medium:posts' },
      }

      expect(medium.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should return the one spelling of a tag feed', () => {
      const value = { tag: 'fake-news' }
      const expected: FeedEntry = {
        uri: 'https://medium.com/feed/tag/fake-news',
        hint: { key: 'medium:tag' },
      }

      expect(medium.getFeedSpellings('tag', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the publication feed on the subdomain of a page', () => {
      const value = 'https://example-press.medium.com/some-article'
      const expected = 'https://example-press.medium.com/feed'
      const feedUrl = medium.forSite(value)?.getFeedUrl('publication')

      expect(feedUrl).toBe(expected)
    })

    it('should build the publication feed under the scheme of an http page', () => {
      const value = 'http://example-press.medium.com/some-article'
      const expected = 'http://example-press.medium.com/feed'
      const feedUrl = medium.forSite(value)?.getFeedUrl('publication')

      expect(feedUrl).toBe(expected)
    })

    it('should build the tagged feed on the subdomain of a page', () => {
      const value = 'https://example-press.medium.com/tagged/poetry'
      const expected = 'https://example-press.medium.com/feed/tagged/poetry'
      const feedUrl = medium.forSite(value)?.getFeedUrl('tagged', { values: { tag: 'poetry' } })

      expect(feedUrl).toBe(expected)
    })

    it('should return the publication feed of a subdomain page with its hint', () => {
      const value = 'https://example-press.medium.com/some-article'
      const expected: FeedEntry = {
        uri: 'https://example-press.medium.com/feed',
        hint: { key: 'medium:publication' },
      }
      const feedEntry = medium.forSite(value)?.getFeedEntry('publication')

      expect(feedEntry).toEqual(expected)
    })

    it('should build the feed of a user on medium.com from a subdomain page', () => {
      const value = 'https://example-press.medium.com/some-article'
      const expected = 'https://medium.com/@carol/feed'
      const feedUrl = medium.forSite(value)?.getFeedUrl('posts', { values: { username: 'carol' } })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(medium.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(medium, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(medium, [value, value], false)
    })

    it.each(tenantFeedUrls)('should keep the subdomain feed %s', (value) => {
      expectMainFeedUrl(medium, [value, value], false)
    })

    it.each(feedTrailingSlashUrls)('should return undefined for %s, a trailing slash', (value) => {
      expect(medium.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedPageUrls)('should return undefined for the page %s', (value) => {
      expect(medium.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/feed/@carol'

      expect(medium.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a main URL in another letter case', () => {
      const value = 'https://medium.com/@carol/Feed'

      expect(medium.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(medium, [value, expected], true)
      })
    })
  })
})
