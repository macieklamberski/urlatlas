import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { substack } from './substack.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.substack.com/feed', { key: 'substack:newsletter' }],
  ['https://example.substack.com/feed.xml', { key: 'substack:newsletter' }],
  ['https://example.substack.com/feed.rss', { key: 'substack:newsletter' }],
  ['http://example.substack.com/feed', { key: 'substack:newsletter' }],
  ['https://EXAMPLE.substack.com/feed', { key: 'substack:newsletter' }],
  ['https://alice.substack.com/feed?sectionId=12345', { key: 'substack:newsletter-section' }],
  ['https://api.substack.com/feed/podcast/12345.rss', { key: 'substack:podcast' }],
  ['http://api.substack.com/feed/podcast/12345.rss', { key: 'substack:podcast' }],
  ['https://alice.substack.com/feed/podcast/12345.rss', { key: 'substack:podcast' }],
  ['https://api.substack.com/feed/podcast/12345/s/678.rss', { key: 'substack:podcast-section' }],
  ['https://alice.substack.com/feed/podcast/12345/s/678.rss', { key: 'substack:podcast-section' }],
  [
    'https://api.substack.com/feed/podcast/12345/private/abc-123.rss',
    { key: 'substack:private-podcast' },
  ],
  [
    'https://alice.substack.com/feed/podcast/12345/private/abc-123.rss',
    { key: 'substack:private-podcast' },
  ],
  [
    'https://api.substack.com/feed/podcast/spotify/abc-123/12345.rss',
    { key: 'substack:spotify-podcast' },
  ],
  [
    'https://alice.substack.com/feed/podcast/spotify/abc-123/12345.rss',
    { key: 'substack:spotify-podcast' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.substack.com/feed.xml', 'https://example.substack.com/feed'],
  ['https://example.substack.com/feed.rss', 'https://example.substack.com/feed'],
  ['http://example.substack.com/feed.xml', 'http://example.substack.com/feed'],
  [
    'https://alice.substack.com/feed/podcast/12345.rss',
    'https://api.substack.com/feed/podcast/12345.rss',
  ],
  [
    'http://alice.substack.com/feed/podcast/12345.rss',
    'http://api.substack.com/feed/podcast/12345.rss',
  ],
  [
    'http://api.substack.com/feed/podcast/12345.rss',
    'http://api.substack.com/feed/podcast/12345.rss',
  ],
  [
    'https://alice.substack.com/feed/podcast/12345/s/678.rss',
    'https://api.substack.com/feed/podcast/12345/s/678.rss',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.substack.com/p/post',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  ['https://substack.com/@example', 'profile', { username: 'example' }],
  ['https://substack.com/@a', 'profile', { username: 'a' }],
  [
    'https://alicewrites.substack.com/p/first-post',
    'newsletter',
    { host: 'alicewrites.substack.com', scheme: 'https' },
  ],
  [
    'https://alicewrites.substack.com',
    'newsletter',
    { host: 'alicewrites.substack.com', scheme: 'https' },
  ],
  ['https://substack.com/@alice', 'profile', { username: 'alice' }],
  ['https://alice.substack.com', 'newsletter', { host: 'alice.substack.com', scheme: 'https' }],
  ['https://example.substack.com', 'newsletter', { host: 'example.substack.com', scheme: 'https' }],
  ['https://assets.substack.com', 'newsletter', { host: 'assets.substack.com', scheme: 'https' }],
  ['https://substack.com/@bob', 'profile', { username: 'bob' }],
  ['https://substack.com/@user-name', 'profile', { username: 'user-name' }],
  [
    'https://example.substack.com/p/some-article',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  [
    'https://example.substack.com/s/mutual-aid',
    'section',
    { host: 'example.substack.com', slug: 'mutual-aid', scheme: 'https' },
  ],
  ['https://substack.com/@bob/recommendations', 'profile', { username: 'bob' }],
  [
    'https://example.substack.com/podcast',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  [
    'https://example.substack.com/s/episodes',
    'section',
    { host: 'example.substack.com', slug: 'episodes', scheme: 'https' },
  ],
  [
    'https://example.substack.com/',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  [
    'https://example.substack.com/feed.xml',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  ['https://open.substack.com/pub/alice', 'newsletter', { username: 'alice', scheme: 'https' }],
  [
    'https://open.substack.com/pub/alice/p/post-slug',
    'newsletter',
    { username: 'alice', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://substack.com/@carol.old',
  'https://substack.com/home',
  'https://api.substack.com/feed/podcast/12345.rss',
  'https://example.com/@example',
  'https://newsletter.example.com',
  'https://example.com/@alice',
  'https://blog.example.substack.com',
  'https://substack.com',
  'https://www.substack.com',
  'https://example.com',
  'https://api.substack.com/p/post',
  'https://api.substack.com/feed',
  'https://open.substack.com/feed',
  'http://api.substack.com/feed/podcast/12345.rss',
  'not-a-url',
  'https://open.substack.com/pub/',
  'https://open.substack.com/users/1-alice',
]

// A whole-host value that is no hostname, or ends in a dot.
const malformedCustomDomains: Array<string> = [
  'alice:8080',
  '...example.com',
  'a,b.example.com',
  'a~b.example.com',
  `${'a'.repeat(64)}.example.com`,
  'social.example.com.',
]

const privateFeedCases: Array<FeedMainUrlCase> = [
  ['https://alice.substack.com/feed?token=abc-123', 'https://alice.substack.com/feed'],
  [
    'https://alice.substack.com/feed?token=abc-123&sectionId=12345',
    'https://alice.substack.com/feed?sectionId=12345',
  ],
  [
    'https://alice.substack.com/feed?section=essays&token=abc-123&tag=science',
    'https://alice.substack.com/feed?section=essays&tag=science',
  ],
  [
    'https://alice.substack.com/feed?audience=only_paid&token=abc-123',
    'https://alice.substack.com/feed?audience=only_paid',
  ],
  ['https://alice.substack.com/feed.xml?token=abc-123', 'https://alice.substack.com/feed'],
]

describe('substack', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(substack, [value, expected], false)
    })

    it('should return undefined for a newsletter post', () => {
      const value = 'https://example.substack.com/p/some-article'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a newsletter home page', () => {
      const value = 'https://example.substack.com/'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path with another extension', () => {
      const value = 'https://example.substack.com/feed.atom'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast path without a publication', () => {
      const value = 'https://example.substack.com/feed/podcast'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast path without the .rss extension', () => {
      const value = 'https://api.substack.com/feed/podcast/12345'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://substack.com/feed'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www.substack.com', () => {
      const value = 'https://www.substack.com/feed'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.substack.com/feed'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a newsletter feed on the API host', () => {
      const value = 'https://api.substack.com/feed'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a newsletter feed on the app host', () => {
      const value = 'https://open.substack.com/feed'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed.xml on the API host', () => {
      const value = 'https://api.substack.com/feed.xml'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section feed on the API host', () => {
      const value = 'https://api.substack.com/feed?sectionId=12345'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a newsletter feed on the API host with a port', () => {
      const value = 'https://api.substack.com:8443/feed'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://www.example.com/feed'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast feed on a custom domain', () => {
      const value = 'https://example.com/feed/podcast/12345.rss'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug in place of the newsletter section id', () => {
      const value = 'https://alice.substack.com/feed?sectionId=essays'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug in place of the publication id', () => {
      const value = 'https://api.substack.com/feed/podcast/my-show.rss'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug in place of the publication id on its own host', () => {
      const value = 'https://alice.substack.com/feed/podcast/my-show.rss'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug in place of the podcast section id', () => {
      const value = 'https://api.substack.com/feed/podcast/12345/s/essays.rss'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug in place of the private podcast publication id', () => {
      const value = 'https://alice.substack.com/feed/podcast/my-show/private/abc-123.rss'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug in place of the Spotify podcast publication id', () => {
      const value = 'https://alice.substack.com/feed/podcast/spotify/abc-123/my-show.rss'

      expect(substack.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the newsletter feed of a publication', () => {
      const value = {
        scheme: 'https',
        host: 'example.substack.com',
      }
      const expected = 'https://example.substack.com/feed'

      expect(substack.feeds.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it('should build the newsletter feed of a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'www.example.com',
      }
      const expected = 'https://www.example.com/feed'

      expect(substack.feeds.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it('should build the newsletter feed of a publication from its label', () => {
      const value = { username: 'alice' }
      const expected = 'https://alice.substack.com/feed'

      expect(substack.feeds.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it('should build the newsletter feed of a publication over http for an http page', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
      }
      const expected = 'http://alice.substack.com/feed'

      expect(substack.feeds.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it('should build the newsletter feed of a custom domain over https from its host', () => {
      const value = { customDomain: 'www.example.com' }
      const expected = 'https://www.example.com/feed'

      expect(substack.feeds.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it.each(malformedCustomDomains)(
      'should build no newsletter feed of the custom domain %s',
      (customDomain) => {
        const feedUrl = substack.feeds.getFeedUrl('newsletter', { values: { customDomain } })

        expect(feedUrl).toBeUndefined()
      },
    )

    it('should return undefined for the newsletter feed of the apex host', () => {
      const value = {
        scheme: 'https',
        host: 'substack.com',
      }

      expect(substack.feeds.getFeedUrl('newsletter', { values: value })).toBeUndefined()
    })

    it('should build the publication feed of a profile on the apex host', () => {
      const value = 'https://substack.com/@alice'
      const params = { username: 'alice' }
      const expected = 'https://alice.substack.com/feed'
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('newsletter', { values: params })).toBe(expected)
    })

    it('should return undefined for the newsletter feed of the API host', () => {
      const value = {
        scheme: 'https',
        host: 'api.substack.com',
      }

      expect(substack.feeds.getFeedUrl('newsletter', { values: value })).toBeUndefined()
    })

    it('should return undefined for the section feed of the app host', () => {
      const value = {
        scheme: 'https',
        host: 'open.substack.com',
        section: '12345',
      }

      expect(substack.feeds.getFeedUrl('newsletter-section', { values: value })).toBeUndefined()
    })

    it('should return undefined for the newsletter feed on the site of a shared link', () => {
      const value = 'https://open.substack.com/pub/alice'
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('newsletter')).toBeUndefined()
    })

    it('should build the feed of a newsletter section', () => {
      const value = {
        scheme: 'https',
        host: 'example.substack.com',
        section: '12345',
      }
      const expected = 'https://example.substack.com/feed?sectionId=12345'

      expect(substack.feeds.getFeedUrl('newsletter-section', { values: value })).toBe(expected)
    })

    it('should build the podcast feed of a publication on the API host', () => {
      const value = { publication: '12345' }
      const expected = 'https://api.substack.com/feed/podcast/12345.rss'

      expect(substack.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the feed of a podcast section on the API host', () => {
      const value = {
        publication: '12345',
        section: '678',
      }
      const expected = 'https://api.substack.com/feed/podcast/12345/s/678.rss'

      expect(substack.feeds.getFeedUrl('podcast-section', { values: value })).toBe(expected)
    })

    it('should build the private podcast feed of a listener', () => {
      const value = {
        scheme: 'https',
        host: 'example.substack.com',
        publication: '12345',
        token: 'abc-123',
      }
      const expected = 'https://example.substack.com/feed/podcast/12345/private/abc-123.rss'

      expect(substack.feeds.getFeedUrl('private-podcast', { values: value })).toBe(expected)
    })

    it('should build the Spotify podcast feed of a listener', () => {
      const value = {
        scheme: 'https',
        host: 'example.substack.com',
        publication: '12345',
        token: 'abc-123',
      }
      const expected = 'https://example.substack.com/feed/podcast/spotify/abc-123/12345.rss'

      expect(substack.feeds.getFeedUrl('spotify-podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for a slug in place of the newsletter section id', () => {
      const value = {
        scheme: 'https',
        host: 'example.substack.com',
        section: 'essays',
      }

      expect(substack.feeds.getFeedUrl('newsletter-section', { values: value })).toBeUndefined()
    })

    it('should return undefined for a slug in place of the publication id', () => {
      const value = { publication: 'my-show' }

      expect(substack.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for a slug in place of the podcast section id', () => {
      const value = {
        publication: '12345',
        section: 'essays',
      }

      expect(substack.feeds.getFeedUrl('podcast-section', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the newsletter feed under feed, feed.xml and feed.rss', () => {
      const value = {
        scheme: 'https',
        host: 'example.substack.com',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.substack.com/feed',
          'https://example.substack.com/feed.xml',
          'https://example.substack.com/feed.rss',
        ],
        hint: { key: 'substack:newsletter' },
      }

      expect(substack.feeds.getFeedSpellings('newsletter', { values: value })).toEqual(expected)
    })

    it('should return the podcast feed on the API host alone without a publication host', () => {
      const value = { publication: '12345' }
      const expected: FeedEntry = {
        uri: 'https://api.substack.com/feed/podcast/12345.rss',
        hint: { key: 'substack:podcast' },
      }

      expect(substack.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the newsletter feed at the origin of a post', () => {
      const value = 'https://example.substack.com/p/some-article'
      const expected = 'https://example.substack.com/feed'
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('newsletter')).toBe(expected)
    })

    it('should keep the http scheme of a post', () => {
      const value = 'http://example.substack.com/p/some-article'
      const expected = 'http://example.substack.com/feed'
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('newsletter')).toBe(expected)
    })

    it('should build the newsletter feed at the origin of a custom domain', () => {
      const value = 'https://www.example.com/p/some-article'
      const expected = 'https://www.example.com/feed'
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('newsletter')).toBe(expected)
    })

    it('should build the section feed at the origin of a custom domain', () => {
      const value = 'https://www.example.com/s/essays'
      const params = { section: '12345' }
      const expected = 'https://www.example.com/feed?sectionId=12345'
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('newsletter-section', { values: params })).toBe(expected)
    })

    it('should build the podcast feed on the API host for a publication page', () => {
      const value = 'https://example.substack.com/podcast'
      const params = { publication: '12345' }
      const expected = 'https://api.substack.com/feed/podcast/12345.rss'
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })

    it('should return the podcast feed on the API host and on the publication host', () => {
      const value = 'https://example.substack.com/podcast'
      const params = { publication: '12345' }
      const expected: FeedSpellings = {
        uri: [
          'https://api.substack.com/feed/podcast/12345.rss',
          'https://example.substack.com/feed/podcast/12345.rss',
        ],
        hint: { key: 'substack:podcast' },
      }
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params })).toEqual(expected)
    })

    it('should return the podcast section feed on the API host and on the publication host', () => {
      const value = 'https://example.substack.com/podcast'
      const params = {
        publication: '12345',
        section: '678',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://api.substack.com/feed/podcast/12345/s/678.rss',
          'https://example.substack.com/feed/podcast/12345/s/678.rss',
        ],
        hint: { key: 'substack:podcast-section' },
      }
      const pageFeeds = substack.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast-section', { values: params })).toEqual(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(substack.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(privateFeedCases)('should write %s without its private key', (value, expected) => {
      expect(substack.feeds.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep the spelling of a tag', () => {
      const value = 'https://alice.substack.com/feed?tag=a+b%20c'

      expect(substack.feeds.getMainFeedUrl(value)).toBe(value)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(substack, [value, expected], false)
    })

    it('should keep a newsletter feed over http', () => {
      const value = 'http://example.substack.com/feed'

      expect(getMainFeedUrl(value, [substack])).toBe(value)
    })

    it('should keep a section feed already on its main URL', () => {
      const value = 'https://alice.substack.com/feed?sectionId=12345'

      expect(getMainFeedUrl(value, [substack])).toBe(value)
    })

    it('should keep a podcast feed already on the API host', () => {
      const value = 'https://api.substack.com/feed/podcast/12345.rss'

      expect(getMainFeedUrl(value, [substack])).toBe(value)
    })

    it('should keep a private podcast feed on a publication host', () => {
      const value = 'https://alice.substack.com/feed/podcast/12345/private/abc-123.rss'

      expect(getMainFeedUrl(value, [substack])).toBe(value)
    })

    it('should return undefined for a feed.xml on a custom domain', () => {
      const value = 'https://www.example.com/feed.xml'

      expect(getMainFeedUrl(value, [substack])).toBeUndefined()
    })

    it('should return undefined for a slug in place of the publication id', () => {
      const value = 'https://alice.substack.com/feed/podcast/my-show.rss'

      expect(getMainFeedUrl(value, [substack])).toBeUndefined()
    })

    it('should return undefined for a slug in place of the podcast section id', () => {
      const value = 'https://alice.substack.com/feed/podcast/12345/s/essays.rss'

      expect(getMainFeedUrl(value, [substack])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should build the newsletter feed of a shared link', () => {
      const value = 'https://open.substack.com/pub/alice/p/post-slug'
      const values = substack.pages.readUrl(value)?.values
      const expected = 'https://alice.substack.com/feed'

      expect(substack.feeds.getFeedUrl('newsletter', { values })).toBe(expected)
    })

    it('should build the page of a newsletter on its own host', () => {
      const value = {
        scheme: 'https',
        host: 'alice.substack.com',
      }
      const expected = 'https://alice.substack.com'

      expect(substack.pages.buildUrl('newsletter', value)).toBe(expected)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(substack.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(substack.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.substack.com/S/mutual-aid'
      const page = substack.pages.readUrl(value)

      expect(page?.key).toBe('section')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
