import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { pagecord } from './pagecord.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.pagecord.com/feed.xml', { key: 'pagecord:blog' }],
  ['http://alice.pagecord.com/feed.xml', { key: 'pagecord:blog' }],
  ['https://alice.pagecord.com/feed', { key: 'pagecord:blog' }],
  ['https://alice.pagecord.com/feed.rss', { key: 'pagecord:blog' }],
  ['https://alice.pagecord.com/feed.xml?tag=photography', { key: 'pagecord:tag' }],
  ['http://alice.pagecord.com/feed.xml?tag=photography', { key: 'pagecord:tag' }],
  [
    'https://alice.pagecord.com/feed.xml?tag=photography&without_tag=personal',
    { key: 'pagecord:tag' },
  ],
  ['https://alice.pagecord.com/feed?tag=photography', { key: 'pagecord:tag' }],
  ['https://alice.pagecord.com/feed.rss?tag=photography', { key: 'pagecord:tag' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.pagecord.com/feed', 'https://alice.pagecord.com/feed.xml'],
  ['https://alice.pagecord.com/feed.rss', 'https://alice.pagecord.com/feed.xml'],
  ['http://alice.pagecord.com/feed', 'http://alice.pagecord.com/feed.xml'],
  [
    'https://alice.pagecord.com/feed?tag=photography',
    'https://alice.pagecord.com/feed.xml?tag=photography',
  ],
  [
    'https://alice.pagecord.com/feed.rss?tag=photography',
    'https://alice.pagecord.com/feed.xml?tag=photography',
  ],
  [
    'https://alice.pagecord.com/feed?tag=photography&without_tag=personal',
    'https://alice.pagecord.com/feed.xml?tag=photography&without_tag=personal',
  ],
]

const feedUnchangedValues: Array<string> = ['https://example.com/feed']

const feedMainUrls = [
  'http://alice.pagecord.com/feed.xml',
  'https://alice.pagecord.com/feed.xml?tag=photography',
]

describe('pagecord', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(pagecord, [value, expected], false)
    })

    it('should return undefined for a blog post', () => {
      const value = 'https://alice.pagecord.com/some-post-slug'

      expect(pagecord.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file extension that names no feed', () => {
      const value = 'https://alice.pagecord.com/feed.atom'

      expect(pagecord.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://pagecord.com/feed.xml'

      expect(pagecord.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.pagecord.com/feed.xml'

      expect(pagecord.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example.pagecord.com/feed.xml'

      expect(pagecord.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed.xml'

      expect(pagecord.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the feed of the blog a post is on', () => {
      const value = 'https://alice.pagecord.com/some-post-slug'
      const expected = 'https://alice.pagecord.com/feed.xml'
      const feedUrl = pagecord.forSite(value)?.getFeedUrl('blog')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://alice.pagecord.com/'
      const expected = 'http://alice.pagecord.com/feed.xml'
      const feedUrl = pagecord.forSite(value)?.getFeedUrl('blog')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://alice.pagecord.com/?tag=photography'
      const params = { tag: 'photography' }
      const expected = 'https://alice.pagecord.com/feed.xml?tag=photography'
      const feedUrl = pagecord.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return the blog feed under its three spellings', () => {
      const value = 'https://alice.pagecord.com/'
      const expected: FeedSpellings = {
        uri: [
          'https://alice.pagecord.com/feed.xml',
          'https://alice.pagecord.com/feed',
          'https://alice.pagecord.com/feed.rss',
        ],
        hint: { key: 'pagecord:blog' },
      }
      const feed = pagecord.forSite(value)?.getFeedSpellings('blog')

      expect(feed).toEqual(expected)
    })

    it('should return the tag feed under its three spellings', () => {
      const value = 'https://alice.pagecord.com/'
      const params = { tag: 'photography' }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.pagecord.com/feed.xml?tag=photography',
          'https://alice.pagecord.com/feed?tag=photography',
          'https://alice.pagecord.com/feed.rss?tag=photography',
        ],
        hint: { key: 'pagecord:tag' },
      }
      const feed = pagecord.forSite(value)?.getFeedSpellings('tag', { values: params })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(pagecord, [value, value], false)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(pagecord, [value, expected], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(pagecord.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
