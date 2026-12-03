import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { posthaven } from './posthaven.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://erin.posthaven.com/posts.atom', { key: 'posthaven:posts' }],
  ['http://erin.posthaven.com/posts.atom', { key: 'posthaven:posts' }],
  ['https://bob.posthaven.com/tag/webapp.atom', { key: 'posthaven:tag' }],
  ['https://carol.posthaven.com/tag/Kurd.atom', { key: 'posthaven:tag' }],
  ['https://frank.posthaven.com/tag/Bill%20Everett.atom', { key: 'posthaven:tag' }],
  [
    "https://frank.posthaven.com/tag/Cosmic%20Debris:%20Kirby%20in%20the%20'70s.atom",
    { key: 'posthaven:tag' },
  ],
  ['https://dave.posthaven.com/tag/NEST%20U.S.A.atom', { key: 'posthaven:tag' }],
]

const feedUnchangedValues: Array<string> = ['http://example.com/posts.atom']

const pageCases: Array<PageCase> = [
  [
    'https://example.posthaven.com/tag/travel',
    'tag',
    { host: 'example.posthaven.com', tag: 'travel', scheme: 'https' },
  ],
  ['https://example.posthaven.com/', 'blog', { host: 'example.posthaven.com', scheme: 'https' }],
  ['https://alice.posthaven.com', 'blog', { host: 'alice.posthaven.com', scheme: 'https' }],
  [
    'https://anything.posthaven.com/post',
    'blog',
    { host: 'anything.posthaven.com', scheme: 'https' },
  ],
  [
    'https://alice.posthaven.com/some-post-slug',
    'blog',
    { host: 'alice.posthaven.com', scheme: 'https' },
  ],
  ['http://alice.posthaven.com', 'blog', { host: 'alice.posthaven.com', scheme: 'http' }],
  [
    'https://alice.posthaven.com/tag/Feature%20Releases',
    'tag',
    { host: 'alice.posthaven.com', tag: 'Feature Releases', scheme: 'https' },
  ],
  [
    'https://alice.posthaven.com/tag/Feature%20Releases.atom',
    'tag',
    { host: 'alice.posthaven.com', tag: 'Feature Releases', scheme: 'https' },
  ],
  [
    'https://alice.posthaven.com/tag/NEST%20U.S.A.atom',
    'tag',
    { host: 'alice.posthaven.com', tag: 'NEST U.S.A', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/tag/travel',
  'https://posthaven.com',
  'https://www.posthaven.com',
  'https://blog.example.posthaven.com',
  'https://example.com',
  'https://example.com/',
  'not-a-url',
]

const feedMainUrls = [
  'https://erin.posthaven.com/posts.atom',
  'http://erin.posthaven.com/posts.atom',
  'https://bob.posthaven.com/tag/webapp.atom',
]

describe('posthaven', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = posthaven.feeds.readUrl(value)

      expect(posthaven.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://bob.posthaven.com/tag/webapp'

      expect(posthaven.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts path without the feed extension', () => {
      const value = 'https://erin.posthaven.com/posts'

      expect(posthaven.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file extension that names no feed', () => {
      const value = 'https://erin.posthaven.com/posts.rss'

      expect(posthaven.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed without a tag', () => {
      const value = 'https://erin.posthaven.com/tag/.atom'

      expect(posthaven.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.posthaven.com/posts.atom'

      expect(posthaven.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://posthaven.com/posts.atom'

      expect(posthaven.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.posthaven.com/posts.atom'

      expect(posthaven.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/tag/webapp.atom'

      expect(posthaven.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the posts feed without a page', () => {
      expect(posthaven.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://erin.posthaven.com/tag/travel'
      const expected = 'https://erin.posthaven.com/posts.atom'
      const feedUrl = posthaven.feeds.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://erin.posthaven.com/'
      const expected = 'http://erin.posthaven.com/posts.atom'
      const feedUrl = posthaven.feeds.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://erin.posthaven.com/tag/travel'
      const params = { tag: 'travel' }
      const expected = 'https://erin.posthaven.com/tag/travel.atom'
      const feedUrl = posthaven.feeds.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should encode a tag with a space', () => {
      const value = 'https://erin.posthaven.com/'
      const params = { tag: 'Bill Everett' }
      const expected = 'https://erin.posthaven.com/tag/Bill%20Everett.atom'
      const feedUrl = posthaven.feeds.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should keep a percent-encoded tag as written', () => {
      const value = 'https://erin.posthaven.com/tag/Bill%20Everett'
      const params = { tag: 'Bill%20Everett' }
      const expected = 'https://erin.posthaven.com/tag/Bill%20Everett.atom'
      const feedUrl = posthaven.feeds.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the dots of a tag', () => {
      const value = 'https://erin.posthaven.com/'
      const params = { tag: 'NEST U.S.A' }
      const expected = 'https://erin.posthaven.com/tag/NEST%20U.S.A.atom'
      const feedUrl = posthaven.feeds.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://erin.posthaven.com/'
      const feedUrl = posthaven.feeds.forSite(value)?.getFeedUrl('tag')

      expect(feedUrl).toBeUndefined()
    })

    it('should return the feed of a tag with its hint', () => {
      const value = 'https://erin.posthaven.com/tag/travel'
      const params = { tag: 'travel' }
      const expected: FeedEntry = {
        uri: 'https://erin.posthaven.com/tag/travel.atom',
        hint: { key: 'posthaven:tag' },
      }
      const feed = posthaven.feeds.forSite(value)?.getFeedEntry('tag', { values: params })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = posthaven.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [posthaven])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [posthaven])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://alice.posthaven.com/Tag/Feature%20Releases'
      const expected = 'tag'
      const page = posthaven.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = posthaven.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(posthaven.pages.readUrl(value)).toBeUndefined()
    })
  })
})
