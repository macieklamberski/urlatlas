import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bubblelife } from './bubblelife.js'
import type { FeedClaimCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.bubblelife.com/rss?c=12345', { key: 'bubblelife:library' }],
  ['https://example.bubblelife.com/rss?c=12345,nofriends', { key: 'bubblelife:news-alerts' }],
  ['https://example.bubblelife.com/rss?c=12345&t=67890', { key: 'bubblelife:topic' }],
]

const pageCases: Array<PageCase> = [
  [
    'https://sandysprings.bubblelife.com/community/superplotter',
    'community',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', scheme: 'https' },
  ],
  [
    'https://sandysprings.bubblelife.com/community/superplotter/type/rssinfo',
    'community',
    {
      host: 'sandysprings.bubblelife.com',
      community: 'superplotter',
      scheme: 'https',
    },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter/library/35828711',
    'library',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter/library/35828711/key/350370744/Colorados_Small_Business_Boom_Trends_and_Talent_Strategies_for_the_Future',
    'library',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://plano.bubblelife.com/community/plano_news/type/rssinfo',
    'community',
    {
      host: 'plano.bubblelife.com',
      community: 'plano_news',
      scheme: 'https',
    },
  ],
  [
    'https://maplegrove.bubblelife.com/community/maplegrove_news/type/rssinfo',
    'community',
    {
      host: 'maplegrove.bubblelife.com',
      community: 'maplegrove_news',
      scheme: 'https',
    },
  ],
  [
    'https://sandysprings.bubblelife.com/community/superplotter/library/1',
    'library',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', id: '1', scheme: 'https' },
  ],
  [
    'https://coppell.bubblelife.com/community/acme_law_pc_56',
    'community',
    { host: 'coppell.bubblelife.com', community: 'acme_law_pc_56', scheme: 'https' },
  ],
  [
    'http://sandysprings.bubblelife.com/community/superplotter',
    'community',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', scheme: 'http' },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter',
    'community',
    { host: 'denver.bubblelife.com', community: 'denver_ireporter', scheme: 'https' },
  ],
  [
    'https://plano.bubblelife.com/community/plano_news',
    'community',
    { host: 'plano.bubblelife.com', community: 'plano_news', scheme: 'https' },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter/library/35828711/type/rssinfo',
    'library-rssinfo',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://maplegrove.bubblelife.com/community/maplegrove_news/library/35660940/type/rssinfo',
    'library-rssinfo',
    {
      host: 'maplegrove.bubblelife.com',
      community: 'maplegrove_news',
      id: '35660940',
      scheme: 'https',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://sandysprings.bubblelife.com/Community/SuperPlotter',
    'community',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', scheme: 'https' },
  ],
  [
    'https://sandysprings.bubblelife.com/community/SuperPlotter',
    'community',
    { host: 'sandysprings.bubblelife.com', community: 'superplotter', scheme: 'https' },
  ],
  [
    'https://denver.bubblelife.com/Community/Denver_IReporter/library/35828711',
    'library',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://denver.bubblelife.com/community/Denver_IReporter/library/35828711',
    'library',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
  [
    'https://denver.bubblelife.com/community/denver_ireporter/library/35828711/type/rssinfo/',
    'library-rssinfo',
    {
      host: 'denver.bubblelife.com',
      community: 'denver_ireporter',
      id: '35828711',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://coppell.bubblelife.com/',
  'https://coppell.bubblelife.com/communitys/acme_law_pc_56',
  'https://bubblelife.com/community/superplotter',
  'https://example.com/community/superplotter',
  'not-a-url',
]

describe('bubblelife', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bubblelife.feeds.readUrl(value)

      expect(bubblelife.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return the library hint for a feed on a tenant with underscores', () => {
      const value = 'https://alice_bob.bubblelife.com/rss?c=1234567'
      const expected: FeedHint = { key: 'bubblelife:library' }

      expect(bubblelife.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the library hint for a feed over http', () => {
      const value = 'http://alice.bubblelife.com/rss?c=12345'
      const expected: FeedHint = { key: 'bubblelife:library' }

      expect(bubblelife.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a library feed with an uppercase feed path', () => {
      const value = 'https://example.bubblelife.com/RSS?C=35660940'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the topic hint for a topic feed with the parameters reordered', () => {
      const value = 'http://example.bubblelife.com/rss?t=67890&c=12345'
      const expected: FeedHint = { key: 'bubblelife:topic' }

      expect(bubblelife.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the news alerts hint for a news alert feed with an encoded comma', () => {
      const value = 'https://example.bubblelife.com/rss?c=12345%2Cnofriends'
      const expected: FeedHint = { key: 'bubblelife:news-alerts' }

      expect(bubblelife.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an id with another suffix', () => {
      const value = 'https://example.bubblelife.com/rss?c=12345,friends'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of a library id', () => {
      const value = 'https://example.bubblelife.com/rss?c=news'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic feed under a word in place of a library id', () => {
      const value = 'https://example.bubblelife.com/rss?c=news&t=67890'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news alert feed under a word in place of an id', () => {
      const value = 'https://example.bubblelife.com/rss?c=news,nofriends'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without an id', () => {
      const value = 'https://example.bubblelife.com/rss'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community page', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://bubblelife.com/rss?c=12345'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.bubblelife.com/rss?c=12345'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss?c=12345'

      expect(bubblelife.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a community from its first library id', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = { id: '12345' }
      const expected = 'https://example.bubblelife.com/rss?c=12345'
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the library feed from its id', () => {
      const value = 'https://example.bubblelife.com/community/superplotter/library/12345'
      const params = { id: '12345' }
      const expected = 'https://example.bubblelife.com/rss?c=12345'
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('library', { values: params })).toBe(expected)
    })

    it('should build the news alert feed with the nofriends suffix', () => {
      const value = 'https://example.bubblelife.com/community/example_news/type/rssinfo'
      const params = { id: '12345' }
      const expected = 'https://example.bubblelife.com/rss?c=12345,nofriends'
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news-alerts', { values: params })).toBe(expected)
    })

    it('should build the topic feed from a library id and a topic id', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = {
        id: '12345',
        topic: '67890',
      }
      const expected = 'https://example.bubblelife.com/rss?c=12345&t=67890'
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http community page', () => {
      const value = 'http://example.bubblelife.com/community/superplotter'
      const params = { id: '12345' }
      const expected = 'http://example.bubblelife.com/rss?c=12345'
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should return undefined for a word in place of a library id', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = { id: 'news' }
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('library', { values: params })).toBeUndefined()
    })

    it('should return undefined for a topic feed without a topic', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = { id: '12345' }
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBeUndefined()
    })

    it('should return undefined without the page of a community', () => {
      const value = { id: '12345' }

      expect(bubblelife.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed under the posts hint', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = { id: '12345' }
      const expected: FeedEntry = {
        uri: 'https://example.bubblelife.com/rss?c=12345',
        hint: { key: 'bubblelife:posts' },
      }
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: params })).toEqual(expected)
    })

    it('should return the same feed under the library hint', () => {
      const value = 'https://example.bubblelife.com/community/superplotter/library/12345'
      const params = { id: '12345' }
      const expected: FeedEntry = {
        uri: 'https://example.bubblelife.com/rss?c=12345',
        hint: { key: 'bubblelife:library' },
      }
      const pageFeeds = bubblelife.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('library', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a topic feed with its parameters sorted by name', () => {
      const value = 'http://example.bubblelife.com/rss?t=67890&c=12345'
      const expected = 'http://example.bubblelife.com/rss?c=12345&t=67890'

      expect(getMainFeedUrl(value, [bubblelife])).toBe(expected)
    })

    it('should keep a library feed over https', () => {
      const value = 'https://example.bubblelife.com/rss?c=12345'

      expect(getMainFeedUrl(value, [bubblelife])).toBe(value)
    })

    it('should keep a library feed over http', () => {
      const value = 'http://example.bubblelife.com/rss?c=12345'

      expect(getMainFeedUrl(value, [bubblelife])).toBe(value)
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://sandysprings.bubblelife.com/Community/SuperPlotter'
      const page = bubblelife.pages.readUrl(value)

      expect(page?.key).toBe('community')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bubblelife.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bubblelife.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = bubblelife.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
