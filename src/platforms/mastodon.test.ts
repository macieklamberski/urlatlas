import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry, FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { mastodon } from './mastodon.js'

const feedValues: Array<string> = [
  'https://example.com/@Bob.rss',
  'https://example.com/@Bob/with_replies.rss',
  'https://example.com/@Bob/media.rss',
  'https://example.com/@Bob/tagged/mastodev.rss',
  'https://example.com/tags/javascript.rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/@Bob',
    'profile',
    { username: 'Bob', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/Bob',
    'profile',
    { username: 'Bob', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/Bob/statuses/1',
    'profile',
    { username: 'Bob', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user.rss',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user.atom',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/user.json',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user@example.net',
    'profile',
    { username: 'user@example.net', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user@example.net.rss',
    'profile',
    { username: 'user@example.net', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/117299324947033108',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/with_replies',
    'replies',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/media',
    'media',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/tagged/news',
    'tagged',
    { username: 'user', tag: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/tagged',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/tags/javascript/',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/tags/javascript',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/with_replies.rss',
    'replies',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/media.json',
    'media',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/tagged/news.rss',
    'tagged',
    { username: 'user', tag: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/tags/javascript.rss',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/@user/With_replies',
    'replies',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/Media',
    'media',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/Tagged/news',
    'tagged',
    { username: 'user', tag: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Users/Bob',
    'profile',
    { username: 'Bob', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Tags/javascript',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/users',
  'https://example.com/tags',
  'https://example.com/@',
  'https://example.com/about',
  'https://example.com/',
  'https://example.com/blog/@user',
  'not-a-url',
]

describe('mastodon', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(mastodon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/@Bob'

      expect(mastodon.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the server of a profile page', () => {
      const value = 'https://example.com/@Bob'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the at sign of an account on another server', () => {
      const value = 'https://example.com/@bob@example.org'
      const params = { username: 'bob@example.org' }
      const expected = 'https://example.com/@bob@example.org.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = 'https://example.com/@Bob'
      const params = { username: 'a b' }
      const expected = 'https://example.com/@a%20b.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = 'https://example.com/@Bob'
      const params = {}
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBeUndefined()
    })

    it('should build the replies feed of a user', () => {
      const value = 'https://example.com/@Bob/with_replies'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob/with_replies.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('replies', { values: params })).toBe(expected)
    })

    it('should return undefined for the replies feed without a username', () => {
      const value = 'https://example.com/@Bob/with_replies'
      const params = {}
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('replies', { values: params })).toBeUndefined()
    })

    it('should build the media feed of a user', () => {
      const value = 'https://example.com/@Bob/media'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob/media.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('media', { values: params })).toBe(expected)
    })

    it('should return undefined for the media feed without a username', () => {
      const value = 'https://example.com/@Bob/media'
      const params = {}
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('media', { values: params })).toBeUndefined()
    })

    it('should build the feed of a tag of a user', () => {
      const value = 'https://example.com/@Bob/tagged/mastodev'
      const params = {
        username: 'Bob',
        tag: 'mastodev',
      }
      const expected = 'https://example.com/@Bob/tagged/mastodev.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tagged', { values: params })).toBe(expected)
    })

    it('should return undefined for the tagged feed without a tag', () => {
      const value = 'https://example.com/@Bob'
      const params = { username: 'Bob' }
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tagged', { values: params })).toBeUndefined()
    })

    it('should return undefined for the tagged feed without a username', () => {
      const value = 'https://example.com/tags/mastodev'
      const params = { tag: 'mastodev' }
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tagged', { values: params })).toBeUndefined()
    })

    it('should build the feed of a tag', () => {
      const value = 'https://example.com/tags/javascript'
      const params = { tag: 'javascript' }
      const expected = 'https://example.com/tags/javascript.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should encode a non-ASCII letter in a tag', () => {
      const value = 'https://example.com/tags/caf%C3%A9'
      const params = { tag: 'café' }
      const expected = 'https://example.com/tags/caf%C3%A9.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should encode a slash in a tag', () => {
      const value = 'https://example.com/tags/javascript'
      const params = { tag: 'a/b' }
      const expected = 'https://example.com/tags/a%2Fb.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://example.com/tags/javascript'
      const params = {}
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBeUndefined()
    })

    it('should keep the scheme of an http server', () => {
      const value = 'http://example.org/tags/hugo/'
      const params = { tag: 'hugo' }
      const expected = 'http://example.org/tags/hugo.rss'
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should build the posts feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'Bob',
      }
      const expected = 'https://example.com/@Bob.rss'

      expect(mastodon.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = { username: 'Bob' }

      expect(mastodon.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a tag of a user with its hint', () => {
      const value = 'https://example.com/@Bob/tagged/mastodev'
      const params = {
        username: 'Bob',
        tag: 'mastodev',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/@Bob/tagged/mastodev.rss',
        hint: { key: 'mastodon:tagged' },
      }
      const pageFeeds = mastodon.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('tagged', { values: params })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(mastodon.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/@Bob.rss'

      expect(getMainFeedUrl(value, [mastodon])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/@user.RSS'
      const options = { base: [] }
      const expected = 'profile'
      const page = mastodon.pages.readUrl(value, options)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = mastodon.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(mastodon.pages.readUrl(value, options)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = mastodon.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })

  describe('favicons', () => {
    it('should build the lookup URL of an account on its instance', () => {
      const value = { username: 'Gargron' }
      const expected: FaviconEntry = {
        uri: 'https://mastodon.social/api/v1/accounts/lookup?acct=Gargron',
        key: 'api',
        pointers: ['/avatar'],
      }
      const site = mastodon.favicons.forSite('https://mastodon.social/@Gargron')

      expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
    })
  })
})
