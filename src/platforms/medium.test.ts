import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
  ['http://medium.com/feed/@carol', 'https://medium.com/@carol/feed'],
  ['https://medium.com/feed/@alice.example', 'https://medium.com/@alice.example/feed'],
  ['https://medium.com/feed/@Carol', 'https://medium.com/@Carol/feed'],
  ['https://medium.com/feed/@carol?source=rss', 'https://medium.com/@carol/feed?source=rss'],
  ['https://medium.com/feed/@carol#top', 'https://medium.com/@carol/feed#top'],
  ['http://medium.com/@carol/feed', 'https://medium.com/@carol/feed'],
  ['http://medium.com/feed/tag/fake-news', 'https://medium.com/feed/tag/fake-news'],
  [
    'http://medium.com/feed/example-weekly/tagged/machine-learning',
    'https://medium.com/feed/example-weekly/tagged/machine-learning',
  ],
  ['http://medium.com/feed/example-weekly', 'https://medium.com/feed/example-weekly'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.medium.com/feed/@carol', 'https://medium.com/@carol/feed'],
  ['http://www.medium.com/feed/@carol', 'https://medium.com/@carol/feed'],
  ['https://www.medium.com/@carol/feed', 'https://medium.com/@carol/feed'],
  ['http://www.medium.com/@carol/feed?source=rss', 'https://medium.com/@carol/feed?source=rss'],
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
  'https://medium.com/@carol/feed',
  'https://medium.com/@carol/feed?source=rss',
  'https://medium.com/feed/tag/fake-news',
  'https://medium.com/feed/tag/fake-news?source=rss',
  'https://medium.com/feed/example-weekly/tagged/machine-learning',
  'https://medium.com/feed/example-weekly/tagged/machine-learning?source=rss',
  'https://medium.com/feed/example-weekly',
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

const pageCases: Array<PageCase> = [
  ['https://medium.com/@bob', 'user', { username: 'bob' }],
  ['https://medium.com/@bob/some-article', 'user', { username: 'bob' }],
  ['https://medium.com/tag/javascript', 'tag', { tag: 'javascript' }],
  ['https://medium.com/Tag/javascript', 'publication', { publication: 'Tag' }],
  [
    'https://medium.com/towards-data-science',
    'publication',
    { publication: 'towards-data-science' },
  ],
  ['https://medium.com/12345', 'publication', { publication: '12345' }],
  [
    'https://medium.com/towards-data-science/tagged/machine-learning',
    'publication',
    { publication: 'towards-data-science', tag: 'machine-learning' },
  ],
  [
    'https://medium.com/towards-data-science/Tagged/machine-learning',
    'publication',
    { publication: 'towards-data-science' },
  ],
  [
    'https://alice.medium.com/some-article',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', scheme: 'https' },
  ],
  [
    'https://alice.medium.com',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', scheme: 'https' },
  ],
  [
    'https://alice.medium.com/tagged/engineering',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', tag: 'engineering', scheme: 'https' },
  ],
  [
    'https://alice.medium.com/Tagged/engineering',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', scheme: 'https' },
  ],
  [
    'http://alice.medium.com/some-article',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', scheme: 'http' },
  ],
  ['https://medium.com/m/signin', 'publication', { publication: 'm' }],
  ['https://medium.com/p/3f6a1b2c4d5e', 'publication', { publication: 'p' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.medium.com/@bob', 'user', { username: 'bob' }],
  [
    'https://www.medium.com/towards-data-science',
    'publication',
    { publication: 'towards-data-science' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://a.b.medium.com',
  'https://medium.com',
  'https://medium.com/',
  'https://example.com/@bob',
  'not-a-url',
]

describe('medium', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = medium.feeds.readUrl(value)

      expect(medium.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return the posts hint and not the publication hint for a feed under an @ name', () => {
      const value = 'https://medium.com/feed/@carol'
      const expected: FeedHint = { key: 'medium:posts' }

      expect(medium.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the publication hint for a publication named like a route word', () => {
      const value = 'https://medium.com/feed/tag'
      const expected: FeedHint = { key: 'medium:publication' }

      expect(medium.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://medium.com/@carol'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://medium.com/tag/fake-news'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a publication page', () => {
      const value = 'https://medium.com/example-weekly'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subdomain page', () => {
      const value = 'https://example-press.medium.com/some-article'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subdomain tagged page', () => {
      const value = 'https://example-press.medium.com/tagged/poetry'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the bare feed path on medium.com', () => {
      const value = 'https://medium.com/feed'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path under a user feed', () => {
      const value = 'https://medium.com/feed/@carol/latest'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed on a subdomain', () => {
      const value = 'https://example-press.medium.com/feed/@carol'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.b.medium.com/feed'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/feed'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on another host', () => {
      const value = 'https://example.com/feed/@carol'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a string that is no URL', () => {
      const value = 'not-a-url'

      expect(medium.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(medium.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a user', () => {
      const value = { username: 'carol' }
      const expected = 'https://medium.com/@carol/feed'

      expect(medium.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'fake-news' }
      const expected = 'https://medium.com/feed/tag/fake-news'

      expect(medium.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag in a publication', () => {
      const value = {
        publication: 'example-weekly',
        tag: 'machine-learning',
      }
      const expected = 'https://medium.com/feed/example-weekly/tagged/machine-learning'

      expect(medium.feeds.getFeedUrl('tagged', { values: value })).toBe(expected)
    })

    it('should build the feed of a publication', () => {
      const value = { publication: 'example-weekly' }
      const expected = 'https://medium.com/feed/example-weekly'

      expect(medium.feeds.getFeedUrl('publication', { values: value })).toBe(expected)
    })

    it('should return undefined for a user feed without a username', () => {
      const value = {}

      expect(medium.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for a tagged feed without a publication or a host', () => {
      const value = { tag: 'machine-learning' }

      expect(medium.feeds.getFeedUrl('tagged', { values: value })).toBeUndefined()
    })

    it('should return undefined for a publication feed without a publication or a host', () => {
      const value = {}

      expect(medium.feeds.getFeedUrl('publication', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a user with its hint', () => {
      const value = { username: 'carol' }
      const expected: FeedEntry = {
        uri: 'https://medium.com/@carol/feed',
        hint: { key: 'medium:posts' },
      }

      expect(medium.feeds.getFeedEntry('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return both spellings of a user feed, the main URL first', () => {
      const value = { username: 'carol' }
      const expected: FeedSpellings = {
        uri: ['https://medium.com/@carol/feed', 'https://medium.com/feed/@carol'],
        hint: { key: 'medium:posts' },
      }

      expect(medium.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should return the one spelling of a tag feed', () => {
      const value = { tag: 'fake-news' }
      const expected: FeedEntry = {
        uri: 'https://medium.com/feed/tag/fake-news',
        hint: { key: 'medium:tag' },
      }

      expect(medium.feeds.getFeedSpellings('tag', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the publication feed on the subdomain of a page', () => {
      const value = 'https://example-press.medium.com/some-article'
      const expected = 'https://example-press.medium.com/feed'
      const feedUrl = medium.feeds.forSite(value)?.getFeedUrl('publication')

      expect(feedUrl).toBe(expected)
    })

    it('should build the publication feed under the scheme of an http page', () => {
      const value = 'http://example-press.medium.com/some-article'
      const expected = 'http://example-press.medium.com/feed'
      const feedUrl = medium.feeds.forSite(value)?.getFeedUrl('publication')

      expect(feedUrl).toBe(expected)
    })

    it('should build the tagged feed on the subdomain of a page', () => {
      const value = 'https://example-press.medium.com/tagged/poetry'
      const expected = 'https://example-press.medium.com/feed/tagged/poetry'
      const feedUrl = medium.feeds
        .forSite(value)
        ?.getFeedUrl('tagged', { values: { tag: 'poetry' } })

      expect(feedUrl).toBe(expected)
    })

    it('should return the publication feed of a subdomain page with its hint', () => {
      const value = 'https://example-press.medium.com/some-article'
      const expected: FeedEntry = {
        uri: 'https://example-press.medium.com/feed',
        hint: { key: 'medium:publication' },
      }
      const feedEntry = medium.feeds.forSite(value)?.getFeedEntry('publication')

      expect(feedEntry).toEqual(expected)
    })

    it('should build the feed of a user on medium.com from a subdomain page', () => {
      const value = 'https://example-press.medium.com/some-article'
      const expected = 'https://medium.com/@carol/feed'
      const feedUrl = medium.feeds
        .forSite(value)
        ?.getFeedUrl('posts', { values: { username: 'carol' } })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [medium])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = medium.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [medium])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = medium.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [medium])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(tenantFeedUrls)('should keep the subdomain feed %s', (value) => {
      const exactRead = medium.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [medium])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedTrailingSlashUrls)('should return undefined for %s, a trailing slash', (value) => {
      expect(getMainFeedUrl(value, [medium])).toBeUndefined()
    })

    it.each(feedPageUrls)('should return undefined for the page %s', (value) => {
      expect(getMainFeedUrl(value, [medium])).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/feed/@carol'

      expect(getMainFeedUrl(value, [medium])).toBeUndefined()
    })

    it('should return undefined for an alias with credentials', () => {
      const value = 'https://alice:secret@medium.com/feed/@carol'

      expect(getMainFeedUrl(value, [medium])).toBeUndefined()
    })

    it('should return undefined for a main URL in another letter case', () => {
      const value = 'https://medium.com/@carol/Feed'

      expect(getMainFeedUrl(value, [medium])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [medium])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = medium.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(medium.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = medium.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should read a square image', () => {
      const value = 'https://cdn-images-1.medium.com/fit/c/150/150/1*Oa7aZoW8TPZrQjlKYzH5dg.jpeg'
      const expected = 'icon'
      const key = medium.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should not read an image that is not square', () => {
      const value = 'https://cdn-images-1.medium.com/fit/c/300/100/0*def456.jpeg'

      expect(medium.favicons.readUrl(value)).toBeUndefined()
    })

    it('should read a square image on the image host pages link', () => {
      const value = 'https://miro.medium.com/v2/resize:fill:150:150/1*Oa7aZoW8TPZrQjlKYzH5dg.jpeg'
      const expected = 'icon'
      const key = medium.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should not read an image that is not square on the image host pages link', () => {
      const value = 'https://miro.medium.com/v2/resize:fill:160:106/1*NMXyOoeQu3L1ZAXqf8QIYw.jpeg'

      expect(medium.favicons.readUrl(value)).toBeUndefined()
    })

    it('should read the wordmark as a placeholder on the image host pages link', () => {
      const value = 'https://miro.medium.com/v2/resize:fill:150:150/1*TGH72Nnw24QL3iV9IOm4VA.png'
      const expected = 'placeholder'
      const key = medium.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should read the wordmark as a placeholder', () => {
      const value = 'https://cdn-images-1.medium.com/fit/c/150/150/1*TGH72Nnw24QL3iV9IOm4VA.png'
      const expected = 'placeholder'
      const key = medium.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })
  })
})
