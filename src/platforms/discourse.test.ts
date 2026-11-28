import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { discourse } from './discourse.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.discourse.group/t/hello-world/123.rss', { key: 'discourse:topic' }],
  ['https://example.discourse.group/u/alice/activity.rss', { key: 'discourse:activity' }],
  ['https://example.discourse.group/c/support.rss', { key: 'discourse:category' }],
  ['https://example.discourse.group/c/support/6.rss', { key: 'discourse:category' }],
  ['https://example.discourse.group/c/contribute/feature/2.rss', { key: 'discourse:category' }],
  ['https://example.discourse.group/tag/news/11.rss', { key: 'discourse:tag' }],
  ['https://example.discourse.group/tag/news.rss', { key: 'discourse:tag' }],
  ['http://example.discourse.group/tag/news.rss', { key: 'discourse:tag' }],
  ['https://example.discourse.group/top.rss', { key: 'discourse:top' }],
  ['https://example.discourse.group/top.rss?period=weekly', { key: 'discourse:top' }],
  ['https://example.discourse.group/latest.rss', { key: 'discourse:latest' }],
  ['https://example.discourse.group/posts.rss', { key: 'discourse:posts' }],
  ['http://example.trydiscourse.com/latest.rss', { key: 'discourse:latest' }],
  ['https://example.trydiscourse.com/posts.rss', { key: 'discourse:posts' }],
]

const feedLeftAloneUrls = [
  'http://example.trydiscourse.com/latest.rss',
  'http://example.discourse.group/t/hello-world/123.rss',
  'http://example.discourse.group/c/contribute/feature/2.rss',
  'http://example.discourse.group/tag/news/11.rss',
  'http://example.discourse.group/top.rss?period=weekly',
]

describe('discourse', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(discourse.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a topic page on a forum subdomain', () => {
      const value = 'https://example.discourse.group/t/hello-world/123'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the latest page on a forum subdomain', () => {
      const value = 'https://example.discourse.group/latest'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic feed without its id', () => {
      const value = 'https://example.discourse.group/t/hello-world.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the topic id', () => {
      const value = 'https://example.discourse.group/t/hello-world/last.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed outside the activity path', () => {
      const value = 'https://example.discourse.group/u/alice.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed with a segment after its id', () => {
      const value = 'https://example.discourse.group/tag/news/11/extra.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a sub-path of a forum subdomain', () => {
      const value = 'https://example.discourse.group/forum/latest.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://forum.example.org/latest.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a sub-path of a custom domain', () => {
      const value = 'https://example.com/forum/latest.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://discourse.group/latest.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.trydiscourse.com/latest.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://forum.example.discourse.group/latest.rss'

      expect(discourse.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: 'hello-world',
        topicId: '123',
      }
      const expected = 'https://example.com/t/hello-world/123.rss'

      expect(discourse.feeds.getFeedUrl('topic', value)).toBe(expected)
    })

    it('should build the feed of a topic under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        slug: 'hello-world',
        topicId: '123',
      }
      const expected = 'https://example.com/forum/t/hello-world/123.rss'

      expect(discourse.feeds.getFeedUrl('topic', value)).toBe(expected)
    })

    it('should build the feed of a topic under a root that ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        slug: 'hello-world',
        topicId: '123',
      }
      const expected = 'https://example.com/forum/t/hello-world/123.rss'

      expect(discourse.feeds.getFeedUrl('topic', value)).toBe(expected)
    })

    it('should return undefined for the topic feed of a word in place of the topic id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: 'hello-world',
        topicId: 'last',
      }

      expect(discourse.feeds.getFeedUrl('topic', value)).toBeUndefined()
    })

    it('should return undefined for the topic feed without a topic id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: 'hello-world',
      }

      expect(discourse.feeds.getFeedUrl('topic', value)).toBeUndefined()
    })

    it('should return undefined for the topic feed without a host', () => {
      const value = {
        slug: 'hello-world',
        topicId: '123',
      }

      expect(discourse.feeds.getFeedUrl('topic', value)).toBeUndefined()
    })

    it('should build the activity feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/u/alice/activity.rss'

      expect(discourse.feeds.getFeedUrl('activity', value)).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'support',
      }
      const expected = 'https://example.com/c/support.rss'

      expect(discourse.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should build the feed of a nested category with its id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'contribute/feature/2',
      }
      const expected = 'https://example.com/c/contribute/feature/2.rss'

      expect(discourse.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should encode a space in a category segment and keep the slash between segments', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'help desk/billing',
      }
      const expected = 'https://example.com/c/help%20desk/billing.rss'

      expect(discourse.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should build the feed of a tag with its id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: 'news',
        id: '11',
      }
      const expected = 'https://example.com/tag/news/11.rss'

      expect(discourse.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should build the feed of a tag without its id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: 'news',
      }
      const expected = 'https://example.com/tag/news.rss'

      expect(discourse.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should encode a non-ASCII tag slug', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: '日本',
      }
      const expected = 'https://example.com/tag/%E6%97%A5%E6%9C%AC.rss'

      expect(discourse.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should return undefined for the tag feed without a slug', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(discourse.feeds.getFeedUrl('tag', value)).toBeUndefined()
    })

    it('should build the top feed of a period', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        period: 'weekly',
      }
      const expected = 'https://example.com/top.rss?period=weekly'

      expect(discourse.feeds.getFeedUrl('top', value)).toBe(expected)
    })

    it('should build the top feed without a period', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/top.rss'

      expect(discourse.feeds.getFeedUrl('top', value)).toBe(expected)
    })

    it('should build the latest topics feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/latest.rss'

      expect(discourse.feeds.getFeedUrl('latest', value)).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/latest.rss'

      expect(discourse.feeds.getFeedUrl('latest', value)).toBe(expected)
    })

    it('should return undefined for the latest topics feed without a host', () => {
      const value = {}

      expect(discourse.feeds.getFeedUrl('latest', value)).toBeUndefined()
    })

    it('should build the latest posts feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/posts.rss'

      expect(discourse.feeds.getFeedUrl('posts', value)).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the tag feed with its id and without it', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: 'news',
        id: '11',
      }
      const expected: FeedEntry = {
        uri: ['https://example.com/tag/news/11.rss', 'https://example.com/tag/news.rss'],
        hint: { key: 'discourse:tag' },
      }

      expect(discourse.feeds.getFeedSpellings('tag', value)).toEqual(expected)
    })

    it('should return the tag feed without its id alone for a tag with no id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: 'news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/tag/news.rss',
        hint: { key: 'discourse:tag' },
      }

      expect(discourse.feeds.getFeedSpellings('tag', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the latest topics feed at the origin of a page', () => {
      const value = 'https://example.com/t/hello-world/123'
      const expected = 'https://example.com/latest.rss'
      const pageFeeds = discourse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('latest')).toBe(expected)
    })

    it('should build the latest topics feed at the origin of a page under a sub-path', () => {
      const value = 'https://example.com/forum/t/hello-world/123'
      const expected = 'https://example.com/latest.rss'
      const pageFeeds = discourse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('latest')).toBe(expected)
    })

    it('should build the latest topics feed under a root passed for a page', () => {
      const value = 'https://example.com/forum/t/hello-world/123'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum/latest.rss'
      const pageFeeds = discourse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('latest', params)).toBe(expected)
    })

    it('should keep the http scheme of a page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/posts.rss'
      const pageFeeds = discourse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the top feed of a period at the origin of a page', () => {
      const value = 'https://example.com/top'
      const params = { period: 'weekly' }
      const expected = 'https://example.com/top.rss?period=weekly'
      const pageFeeds = discourse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('top', params)).toBe(expected)
    })

    it('should return the feed of a tag with its hint at the origin of a page', () => {
      const value = 'https://example.com/tag/news'
      const params = { slug: 'news' }
      const expected: FeedEntry = {
        uri: 'https://example.com/tag/news.rss',
        hint: { key: 'discourse:tag' },
      }
      const pageFeeds = discourse.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('tag', params)).toEqual(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(discourse.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [discourse])).toBeUndefined()
    })

    it('should return undefined for the latest topics feed already on its main URL', () => {
      const value = 'https://example.discourse.group/latest.rss'

      expect(getMainFeedUrl(value, [discourse])).toBeUndefined()
    })

    it('should return undefined for a word in place of the topic id', () => {
      const value = 'http://example.discourse.group/t/hello-world/last.rss'

      expect(getMainFeedUrl(value, [discourse])).toBeUndefined()
    })

    it('should return undefined for a tag feed without its id, whose id no URL gives', () => {
      const value = 'https://example.discourse.group/tag/news.rss'

      expect(getMainFeedUrl(value, [discourse])).toBeUndefined()
    })

    it('should return undefined for a feed over http on a custom domain', () => {
      const value = 'http://forum.example.org/latest.rss'

      expect(getMainFeedUrl(value, [discourse])).toBeUndefined()
    })
  })
})
