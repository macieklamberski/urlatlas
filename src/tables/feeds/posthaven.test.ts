import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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

const feedMainUrls = ['http://erin.posthaven.com/posts.atom']

describe('posthaven', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(posthaven, [value, expected], false)
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://bob.posthaven.com/tag/webapp'

      expect(posthaven.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts path without the feed extension', () => {
      const value = 'https://erin.posthaven.com/posts'

      expect(posthaven.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file extension that names no feed', () => {
      const value = 'https://erin.posthaven.com/posts.rss'

      expect(posthaven.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed without a tag', () => {
      const value = 'https://erin.posthaven.com/tag/.atom'

      expect(posthaven.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.posthaven.com/posts.atom'

      expect(posthaven.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://posthaven.com/posts.atom'

      expect(posthaven.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.posthaven.com/posts.atom'

      expect(posthaven.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/tag/webapp.atom'

      expect(posthaven.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://erin.posthaven.com/tag/travel'
      const expected = 'https://erin.posthaven.com/posts.atom'
      const feedUrl = posthaven.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://erin.posthaven.com/'
      const expected = 'http://erin.posthaven.com/posts.atom'
      const feedUrl = posthaven.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://erin.posthaven.com/tag/travel'
      const params = { tag: 'travel' }
      const expected = 'https://erin.posthaven.com/tag/travel.atom'
      const feedUrl = posthaven.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the dots of a tag', () => {
      const value = 'https://erin.posthaven.com/'
      const params = { tag: 'NEST U.S.A' }
      const expected = 'https://erin.posthaven.com/tag/NEST%20U.S.A.atom'
      const feedUrl = posthaven.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return the feed of a tag with its hint', () => {
      const value = 'https://erin.posthaven.com/tag/travel'
      const params = { tag: 'travel' }
      const expected: FeedEntry = {
        uri: 'https://erin.posthaven.com/tag/travel.atom',
        hint: { key: 'posthaven:tag' },
      }
      const feed = posthaven.forSite(value)?.getFeedEntry('tag', { values: params })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(posthaven, [value, value], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(posthaven.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
