import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { peertube } from './peertube.js'

const feedValues: Array<string> = [
  'https://example.org/feeds/videos.xml',
  'https://example.org/feeds/videos.xml?videoChannelName=channel',
  'https://example.org/feeds/videos.xml?accountName=alice',
  'https://example.org/feeds/podcast/videos.xml?videoChannelId=42',
]

const idFeedCases: Array<PageCase> = [
  [
    'https://example.org/feeds/videos.xml?videoChannelId=42',
    'channel',
    { channelId: '42', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7',
    'account',
    { accountId: '7', scheme: 'https', host: 'example.org' },
  ],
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

// A feed URL read on any host, its hint and its main URL.
const anyHostFeedCases: Array<[url: string, hint: FeedHint, mainUrl: string]> = [
  [
    'https://example.org/feeds/videos.xml?videoChannelName=channel',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.rss?videoChannelName=channel',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.rss2?videoChannelName=channel',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelName=channel&format=rss',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelName=channel&format=rss2',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.atom?videoChannelName=channel',
    { key: 'peertube:channel', format: 'atom' },
    'https://example.org/feeds/videos.atom?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.atom1?videoChannelName=channel',
    { key: 'peertube:channel', format: 'atom' },
    'https://example.org/feeds/videos.atom?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelName=channel&format=atom',
    { key: 'peertube:channel', format: 'atom' },
    'https://example.org/feeds/videos.atom?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelName=channel&format=atom1',
    { key: 'peertube:channel', format: 'atom' },
    'https://example.org/feeds/videos.atom?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.json?videoChannelName=channel',
    { key: 'peertube:channel', format: 'json' },
    'https://example.org/feeds/videos.json?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.json1?videoChannelName=channel',
    { key: 'peertube:channel', format: 'json' },
    'https://example.org/feeds/videos.json?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelName=channel&format=json',
    { key: 'peertube:channel', format: 'json' },
    'https://example.org/feeds/videos.json?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelName=channel&format=json1',
    { key: 'peertube:channel', format: 'json' },
    'https://example.org/feeds/videos.json?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.xml?accountName=alice',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.rss?accountName=alice',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.rss2?accountName=alice',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.xml?accountName=alice&format=rss',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.xml?accountName=alice&format=rss2',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.atom?accountName=alice',
    { key: 'peertube:account', format: 'atom' },
    'https://example.org/feeds/videos.atom?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.atom1?accountName=alice',
    { key: 'peertube:account', format: 'atom' },
    'https://example.org/feeds/videos.atom?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.xml?accountName=alice&format=atom',
    { key: 'peertube:account', format: 'atom' },
    'https://example.org/feeds/videos.atom?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.xml?accountName=alice&format=atom1',
    { key: 'peertube:account', format: 'atom' },
    'https://example.org/feeds/videos.atom?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.json?accountName=alice',
    { key: 'peertube:account', format: 'json' },
    'https://example.org/feeds/videos.json?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.json1?accountName=alice',
    { key: 'peertube:account', format: 'json' },
    'https://example.org/feeds/videos.json?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.xml?accountName=alice&format=json',
    { key: 'peertube:account', format: 'json' },
    'https://example.org/feeds/videos.json?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.xml?accountName=alice&format=json1',
    { key: 'peertube:account', format: 'json' },
    'https://example.org/feeds/videos.json?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.xml',
    { key: 'peertube:instance', format: 'rss' },
    'https://example.org/feeds/videos.xml',
  ],
  [
    'https://example.org/feeds/videos.rss',
    { key: 'peertube:instance', format: 'rss' },
    'https://example.org/feeds/videos.xml',
  ],
  [
    'https://example.org/feeds/videos.rss2',
    { key: 'peertube:instance', format: 'rss' },
    'https://example.org/feeds/videos.xml',
  ],
  [
    'https://example.org/feeds/videos.xml?format=rss',
    { key: 'peertube:instance', format: 'rss' },
    'https://example.org/feeds/videos.xml',
  ],
  [
    'https://example.org/feeds/videos.xml?format=rss2',
    { key: 'peertube:instance', format: 'rss' },
    'https://example.org/feeds/videos.xml',
  ],
  [
    'https://example.org/feeds/videos.atom',
    { key: 'peertube:instance', format: 'atom' },
    'https://example.org/feeds/videos.atom',
  ],
  [
    'https://example.org/feeds/videos.atom1',
    { key: 'peertube:instance', format: 'atom' },
    'https://example.org/feeds/videos.atom',
  ],
  [
    'https://example.org/feeds/videos.xml?format=atom',
    { key: 'peertube:instance', format: 'atom' },
    'https://example.org/feeds/videos.atom',
  ],
  [
    'https://example.org/feeds/videos.xml?format=atom1',
    { key: 'peertube:instance', format: 'atom' },
    'https://example.org/feeds/videos.atom',
  ],
  [
    'https://example.org/feeds/videos.json',
    { key: 'peertube:instance', format: 'json' },
    'https://example.org/feeds/videos.json',
  ],
  [
    'https://example.org/feeds/videos.json1',
    { key: 'peertube:instance', format: 'json' },
    'https://example.org/feeds/videos.json',
  ],
  [
    'https://example.org/feeds/videos.xml?format=json',
    { key: 'peertube:instance', format: 'json' },
    'https://example.org/feeds/videos.json',
  ],
  [
    'https://example.org/feeds/videos.xml?format=json1',
    { key: 'peertube:instance', format: 'json' },
    'https://example.org/feeds/videos.json',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelName=channel&format=xml',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelName=channel',
  ],
  [
    'https://example.org/feeds/videos.xml?accountName=alice&format=xml',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountName=alice',
  ],
  [
    'https://example.org/feeds/videos.xml?format=xml',
    { key: 'peertube:instance', format: 'rss' },
    'https://example.org/feeds/videos.xml',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelId=2215',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.rss?videoChannelId=2215',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.rss2?videoChannelId=2215',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelId=2215&format=rss',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelId=2215&format=rss2',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelId=2215&format=xml',
    { key: 'peertube:channel', format: 'rss' },
    'https://example.org/feeds/videos.xml?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.atom?videoChannelId=2215',
    { key: 'peertube:channel', format: 'atom' },
    'https://example.org/feeds/videos.atom?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.atom1?videoChannelId=2215',
    { key: 'peertube:channel', format: 'atom' },
    'https://example.org/feeds/videos.atom?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelId=2215&format=atom',
    { key: 'peertube:channel', format: 'atom' },
    'https://example.org/feeds/videos.atom?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelId=2215&format=atom1',
    { key: 'peertube:channel', format: 'atom' },
    'https://example.org/feeds/videos.atom?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.json?videoChannelId=2215',
    { key: 'peertube:channel', format: 'json' },
    'https://example.org/feeds/videos.json?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.json1?videoChannelId=2215',
    { key: 'peertube:channel', format: 'json' },
    'https://example.org/feeds/videos.json?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelId=2215&format=json',
    { key: 'peertube:channel', format: 'json' },
    'https://example.org/feeds/videos.json?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.xml?videoChannelId=2215&format=json1',
    { key: 'peertube:channel', format: 'json' },
    'https://example.org/feeds/videos.json?videoChannelId=2215',
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.rss?accountId=7',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.rss2?accountId=7',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7&format=rss',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7&format=rss2',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7&format=xml',
    { key: 'peertube:account', format: 'rss' },
    'https://example.org/feeds/videos.xml?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.atom?accountId=7',
    { key: 'peertube:account', format: 'atom' },
    'https://example.org/feeds/videos.atom?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.atom1?accountId=7',
    { key: 'peertube:account', format: 'atom' },
    'https://example.org/feeds/videos.atom?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7&format=atom',
    { key: 'peertube:account', format: 'atom' },
    'https://example.org/feeds/videos.atom?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7&format=atom1',
    { key: 'peertube:account', format: 'atom' },
    'https://example.org/feeds/videos.atom?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.json?accountId=7',
    { key: 'peertube:account', format: 'json' },
    'https://example.org/feeds/videos.json?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.json1?accountId=7',
    { key: 'peertube:account', format: 'json' },
    'https://example.org/feeds/videos.json?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7&format=json',
    { key: 'peertube:account', format: 'json' },
    'https://example.org/feeds/videos.json?accountId=7',
  ],
  [
    'https://example.org/feeds/videos.xml?accountId=7&format=json1',
    { key: 'peertube:account', format: 'json' },
    'https://example.org/feeds/videos.json?accountId=7',
  ],
  [
    'https://example.org/feeds/podcast/videos.xml?videoChannelId=42',
    { key: 'peertube:channel-podcast' },
    'https://example.org/feeds/podcast/videos.xml?videoChannelId=42',
  ],
]

describe('peertube', () => {
  describe('getFeedHint', () => {
    it.each(anyHostFeedCases)('should return the hint of %s on any host', (value, expected) => {
      expect(peertube.feeds.getFeedHint(value, { isAnyHost: true })).toEqual(expected)
    })

    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(peertube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a format PeerTube does not serve', () => {
      const value = 'https://example.org/feeds/videos.xml?accountName=alice&format=csv'

      expect(peertube.feeds.getFeedHint(value, { isAnyHost: true })).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://example.org/c/channel'

      expect(peertube.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(idFeedCases)('should read %s as the %s feed on any host', (value, key, params) => {
      expectRead(peertube.feeds, [value, key, params], false, { isAnyHost: true })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel from its id', () => {
      const value = 'https://example.org/c/channel'
      const params = { channelId: '42' }
      const expected = 'https://example.org/feeds/videos.xml?videoChannelId=42'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should build the Atom feed of a channel from its id', () => {
      const value = 'https://example.org/c/channel'
      const params = { channelId: '42' }
      const expected = 'https://example.org/feeds/videos.atom?videoChannelId=42'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a channel from its name when its id is known too', () => {
      const value = 'https://example.org/c/channel'
      const params = {
        name: 'channel',
        channelId: '42',
      }
      const expected = 'https://example.org/feeds/videos.xml?videoChannelName=channel'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should build the feed of an account from its id', () => {
      const value = 'https://example.org/a/alice'
      const params = { accountId: '7' }
      const expected = 'https://example.org/feeds/videos.xml?accountId=7'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('account', { values: params })).toBe(expected)
    })

    it('should build the Atom feed of a channel', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        name: 'channel',
      }
      const expected = 'https://example.org/feeds/videos.atom?videoChannelName=channel'

      expect(peertube.feeds.getFeedUrl('channel', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the JSON feed of an account', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        name: 'alice',
      }
      const expected = 'https://example.org/feeds/videos.json?accountName=alice'

      expect(peertube.feeds.getFeedUrl('account', { values: value, format: 'json' })).toBe(expected)
    })

    it('should build the feed of a channel on the instance of a page', () => {
      const value = 'https://example.org/c/channel/videos'
      const params = { name: 'channel' }
      const expected = 'https://example.org/feeds/videos.xml?videoChannelName=channel'
      const pageFeeds = peertube.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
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

    it('should build the feed of an account', () => {
      const value = 'https://example.org/a/alice'
      const params = { name: 'alice' }
      const expected = 'https://example.org/feeds/videos.xml?accountName=alice'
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

  describe('getMainFeedUrl', () => {
    it.each(anyHostFeedCases)(
      'should write the main URL of %s on any host',
      (value, _hint, expected) => {
        expect(peertube.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
      },
    )

    it('should return undefined for a channel feed over http', () => {
      const value = 'http://example.org/feeds/videos.xml?videoChannelName=channel'

      expect(getMainFeedUrl(value, [peertube])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      expectRead(peertube.pages, [value, key, params], false, { base: [] })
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
          expectRead(peertube.pages, [value, key, params], true, { base: [] })
        },
      )
    })
  })
})
