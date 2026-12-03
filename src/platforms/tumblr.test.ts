import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase, PlayerCase, PlayerMainUrlCase } from './cases.js'
import { expectFeedHint, expectMainUrl, expectRead } from './cases.js'
import { tumblr } from './tumblr.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.tumblr.com/tagged/updates/rss', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/tagged/caf%C3%A9/rss', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/rss', { key: 'tumblr:posts' }],
  ['http://example.tumblr.com/rss', { key: 'tumblr:posts' }],
  ['https://example.tumblr.com/?format=rss', { key: 'tumblr:theme-posts' }],
  ['https://example.tumblr.com/podcast', { key: 'tumblr:podcast' }],
  ['https://example.tumblr.com/podcast/rss', { key: 'tumblr:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://example.tumblr.com/tagged/updates/rss/', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/rss/', { key: 'tumblr:posts' }],
]

const pageCases: Array<PageCase> = [
  ['http://example.tumblr.com/post/123', 'blog', { scheme: 'http', blog: 'example' }],
  ['https://tumblr.com/example', 'blog', { scheme: 'https', blog: 'example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.tumblr.com/example/123/example-post', 'blog', { scheme: 'https', blog: 'example' }],
  ['https://www.tumblr.com/example/tagged', 'blog', { scheme: 'https', blog: 'example' }],
  [
    'https://www.tumblr.com/example/Tagged/updates',
    'tag',
    { scheme: 'https', blog: 'example', tag: 'updates' },
  ],
  ['https://www.tumblr.com/Blog/view/example', 'blog', { scheme: 'https', blog: 'example' }],
  ['https://www.tumblr.com/blog/view', 'blog', { scheme: 'https', blog: 'blog' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example.tumblr.com/',
  'https://tumblr.com',
  'https://www.tumblr.com/',
  'https://www.tumblr.com/robots.txt',
  'https://www.tumblr.com/alice@example.org',
  'https://blog.example.tumblr.com',
  'https://example.com',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2',
    'post',
    { blogKey: 't:9NYQOutKOEXi4aopdzCr9A', postId: '144854447139' },
  ],
  [
    'https://embed.tumblr.com/embed/post/t:_VkZm-01MMUpjze_q_nAXw/820542561034911744',
    'post',
    { blogKey: 't:_VkZm-01MMUpjze_q_nAXw', postId: '820542561034911744' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://embed.tumblr.com/embed/post/9NYQOutKOEXi4aopdzCr9A/144854447139',
  'https://embed.tumblr.com/embed/post/T:9NYQOutKOEXi4aopdzCr9A/144854447139/v2',
  'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2/',
  'https://embed.tumblr.com/embed/post/t:AbCd/latest/v2',
  'https://embed.tumblr.com/embed/post/t:AbCd/v2',
  'https://embed.tumblr.com/embed/blog/t:AbCd/144854447139',
  'https://embed.tumblr.com/share/post/t:AbCd/144854447139/v2',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2?width=542&language=en_US&did=f089eab98efb5ed4e0ba7e0485e22c1e707fd8e8',
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2',
  ],
  [
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139',
    'https://embed.tumblr.com/embed/post/t:9NYQOutKOEXi4aopdzCr9A/144854447139/v2',
  ],
]

describe('tumblr', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(tumblr, [value, expected], false)
    })

    it('should return undefined for the format query on a post page', () => {
      const value = 'https://example.tumblr.com/post/123?format=rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another format on the blog root', () => {
      const value = 'https://example.tumblr.com/?format=json'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.tumblr.com/post/123'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://example.tumblr.com/tagged/updates'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog root', () => {
      const value = 'https://example.tumblr.com/'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed without a tag', () => {
      const value = 'https://example.tumblr.com/tagged/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under a blog on www.tumblr.com', () => {
      const value = 'https://www.tumblr.com/example/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www.tumblr.com', () => {
      const value = 'https://www.tumblr.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.tumblr.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://tumblr.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(tumblr, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog from its scheme and name', () => {
      const value = {
        scheme: 'https',
        blog: 'example',
      }
      const expected = 'https://example.tumblr.com/rss'

      expect(tumblr.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should write the blog host in lowercase', () => {
      const value = {
        scheme: 'https',
        blog: 'Example',
      }
      const expected = 'https://example.tumblr.com/rss'

      expect(tumblr.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for a blog name that is no host label', () => {
      const value = {
        scheme: 'https',
        blog: 'alice@example.org',
      }

      expect(tumblr.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a scheme', () => {
      const value = { blog: 'example' }

      expect(tumblr.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a blog', () => {
      const value = { scheme: 'https' }

      expect(tumblr.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the posts feed of a blog under the scheme of the page', () => {
      const value = 'https://example.tumblr.com/post/123'
      const expected = 'https://example.tumblr.com/rss'
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://example.tumblr.com/'
      const expected = 'http://example.tumblr.com/rss'
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://example.tumblr.com/tagged/updates'
      const params = {
        blog: 'example',
        tag: 'updates',
      }
      const expected = 'https://example.tumblr.com/tagged/updates/rss'
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should encode a non-ASCII tag', () => {
      const value = 'https://example.tumblr.com/'
      const params = {
        blog: 'example',
        tag: 'café',
      }
      const expected = 'https://example.tumblr.com/tagged/caf%C3%A9/rss'
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://example.tumblr.com/'
      const params = { blog: 'example' }
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBeUndefined()
    })

    it('should build the theme posts feed of a blog', () => {
      const value = 'https://example.tumblr.com/'
      const expected = 'https://example.tumblr.com/?format=rss'
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('theme-posts', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should build the podcast feed of a blog', () => {
      const value = 'https://example.tumblr.com/'
      const expected = 'https://example.tumblr.com/podcast'
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should build the posts feed on the blog host for a www.tumblr.com page', () => {
      const value = 'https://www.tumblr.com/example'
      const expected = 'https://example.tumblr.com/rss'
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://example.tumblr.com/'
      const expected: FeedEntry = {
        uri: 'https://example.tumblr.com/rss',
        hint: { key: 'tumblr:posts' },
      }
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: { blog: 'example' } })).toEqual(expected)
    })

    it('should return the podcast feed at /podcast and at /podcast/rss', () => {
      const value = 'https://example.tumblr.com/'
      const expected: FeedSpellings = {
        uri: ['https://example.tumblr.com/podcast', 'https://example.tumblr.com/podcast/rss'],
        hint: { key: 'tumblr:podcast' },
      }
      const pageFeeds = tumblr.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: { blog: 'example' } })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a podcast feed under rss as its main URL', () => {
      const value = 'https://example.tumblr.com/podcast/rss'
      const expected = 'https://example.tumblr.com/podcast'

      expect(getMainFeedUrl(value, [tumblr])).toBe(expected)
    })

    it('should keep a posts feed over https', () => {
      const value = 'https://example.tumblr.com/rss'

      expect(getMainFeedUrl(value, [tumblr])).toBe(value)
    })

    it('should keep a posts feed over http, whose scheme the table keeps', () => {
      const value = 'http://example.tumblr.com/rss'

      expect(getMainFeedUrl(value, [tumblr])).toBe(value)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://example.tumblr.com/podcast'

      expect(getMainFeedUrl(value, [tumblr])).toBe(value)
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.tumblr.com/Tagged/updates'
      const expected = 'tag'
      const page = tumblr.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(tumblr.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(tumblr.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(tumblr.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(tumblr.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(tumblr.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tumblr.embeds, [value, expected], false)
    })
  })

  describe('favicons', () => {
    it('should build the avatar of a blog', () => {
      const value = { blog: 'staff' }
      const expected = 'https://api.tumblr.com/v2/blog/staff/avatar/512'

      expect(tumblr.favicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })
  })
})
