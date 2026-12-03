import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry, FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { peertube } from './peertube.js'

const feedValues: Array<string> = [
  'https://example.org/feeds/videos.xml',
  'https://example.org/feeds/videos.xml?videoChannelName=channel',
  'https://example.org/feeds/videos.xml?accountName=alice',
  'https://example.org/feeds/podcast/videos.xml?videoChannelId=42',
]

const pageCases: Array<PageCase> = [
  ['https://example.org/c/news', 'channel', { name: 'news', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/c/news/videos',
    'channel',
    { name: 'news', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/c/news@example.com',
    'channel',
    { name: 'news@example.com', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/video-channels/news',
    'channel',
    { name: 'news', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/accounts/alice',
    'account',
    { name: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/a/alice',
    'account',
    { name: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/a/alice/video-channels',
    'account',
    { name: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/c/caf%C3%A9',
    'channel',
    { name: 'café', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/w/abc123', 'instance', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/', 'instance', { scheme: 'https', host: 'example.org' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.org/A/alice',
    'account',
    { name: 'alice', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/C/news', 'channel', { name: 'news', scheme: 'https', host: 'example.org' }],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('peertube', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(peertube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://example.org/c/channel'

      expect(peertube.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel on the instance of a page', () => {
      const value = 'https://example.org/c/channel/videos'
      const params = { name: 'channel' }
      const expected = 'https://example.org/feeds/videos.xml?videoChannelName=channel'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should encode an ampersand in a channel name', () => {
      const value = 'https://example.com/c/news&accountName=alice'
      const params = { name: 'news&accountName=alice' }
      const expected =
        'https://example.com/feeds/videos.xml?videoChannelName=news%26accountName=alice'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should encode a plus in a channel name', () => {
      const value = 'https://example.com/c/a%2Bb'
      const params = { name: 'a+b' }
      const expected = 'https://example.com/feeds/videos.xml?videoChannelName=a%2Bb'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should encode a non-ASCII letter in a channel name', () => {
      const value = 'https://example.com/c/caf%C3%A9'
      const params = { name: 'café' }
      const expected = 'https://example.com/feeds/videos.xml?videoChannelName=caf%C3%A9'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should encode a space in a channel name', () => {
      const value = 'https://example.org/c/channel'
      const params = { name: 'my channel' }
      const expected = 'https://example.org/feeds/videos.xml?videoChannelName=my%20channel'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should return undefined for the channel feed without a name', () => {
      const value = 'https://example.org/c/channel'
      const params = {}
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBeUndefined()
    })

    it('should build the podcast feed of a channel', () => {
      const value = 'https://example.org/c/channel'
      const params = {
        name: 'channel',
        channelId: '42',
      }
      const expected = 'https://example.org/feeds/podcast/videos.xml?videoChannelId=42'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel-podcast', { values: params })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a channel id', () => {
      const value = 'https://example.org/c/channel'
      const params = { name: 'channel' }
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel-podcast', { values: params })).toBeUndefined()
    })

    it('should build the feed of an account', () => {
      const value = 'https://example.org/a/alice'
      const params = { name: 'alice' }
      const expected = 'https://example.org/feeds/videos.xml?accountName=alice'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('account', { values: params })).toBe(expected)
    })

    it('should encode an ampersand in an account name', () => {
      const value = 'https://example.com/a/bob&x=1'
      const params = { name: 'bob&x=1' }
      const expected = 'https://example.com/feeds/videos.xml?accountName=bob%26x=1'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('account', { values: params })).toBe(expected)
    })

    it('should keep the at sign of an account on another instance', () => {
      const value = 'https://example.org/a/alice@example.com'
      const params = { name: 'alice@example.com' }
      const expected = 'https://example.org/feeds/videos.xml?accountName=alice@example.com'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('account', { values: params })).toBe(expected)
    })

    it('should return undefined for the account feed without a name', () => {
      const value = 'https://example.org/a/alice'
      const params = {}
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('account', { values: params })).toBeUndefined()
    })

    it('should build the instance feed on the instance of a page', () => {
      const value = 'https://example.org/videos/trending'
      const expected = 'https://example.org/feeds/videos.xml'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('instance')).toBe(expected)
    })

    it('should keep the scheme of an http instance', () => {
      const value = 'http://example.com/a/alice'
      const params = { name: 'alice' }
      const expected = 'http://example.com/feeds/videos.xml?accountName=alice'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('account', { values: params })).toBe(expected)
    })

    it('should build the instance feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/feeds/videos.xml'

      expect(peertube.feeds.getFeedUrl('instance', { values: value })).toBe(expected)
    })

    it('should return undefined for the instance feed without a page', () => {
      expect(peertube.feeds.getFeedUrl('instance')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a channel with its hint', () => {
      const value = 'https://example.org/c/channel'
      const params = { channelId: '42' }
      const expected: FeedEntry = {
        uri: 'https://example.org/feeds/podcast/videos.xml?videoChannelId=42',
        hint: { key: 'peertube:channel-podcast' },
      }
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('channel-podcast', { values: params })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(peertube.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a channel feed over http', () => {
      const value = 'http://example.org/feeds/videos.xml?videoChannelName=channel'

      expect(getMainFeedUrl(value, [peertube])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = peertube.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(peertube.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/C/news'
      const options = { isAnyHost: true }
      const page = peertube.pages.readUrl(value, options)

      expect(page?.key).toBe('channel')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = peertube.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })

  describe('favicons', () => {
    it('should build the API URL of an account on its instance', () => {
      const value = {
        values: { name: 'framasoft' },
        variant: 'account',
      }
      const expected: FaviconEntry = {
        uri: 'https://framatube.org/api/v1/accounts/framasoft',
        key: 'api',
        pointers: ['/avatars'],
      }
      const site = peertube.favicons.forSite('https://framatube.org/a/framasoft')

      expect(site?.getFaviconEntry('api', value)).toEqual(expected)
    })

    it('should build the API URL of a channel on its instance', () => {
      const value = {
        values: { name: 'non_frama' },
        variant: 'channel',
      }
      const expected: FaviconEntry = {
        uri: 'https://framatube.org/api/v1/video-channels/non_frama',
        key: 'api',
        pointers: ['/avatars'],
      }
      const site = peertube.favicons.forSite('https://framatube.org/c/non_frama')

      expect(site?.getFaviconEntry('api', value)).toEqual(expected)
    })

    it('should read an avatar on any instance', () => {
      const value =
        'https://framatube.org/lazy-static/avatars/5bcda318-5274-4682-9220-307f378f4382.png'
      const expected = 'icon'
      const key = peertube.favicons.readUrl(value, { isAnyHost: true })?.key

      expect(key).toBe(expected)
    })
  })
})
