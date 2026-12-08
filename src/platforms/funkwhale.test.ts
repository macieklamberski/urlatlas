import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { funkwhale } from './funkwhale.js'

const pageCases: Array<PageCase> = [
  [
    'https://open.audio/channels/stralci',
    'channel',
    { channel: 'stralci', scheme: 'https', host: 'open.audio' },
  ],
  [
    'https://open.audio/channels/stralci/episodes',
    'channel',
    { channel: 'stralci', scheme: 'https', host: 'open.audio' },
  ],
  [
    'https://open.audio/channels/@alice@tanukitunes.com',
    'remote-channel',
    { name: 'alice', domain: 'tanukitunes.com', scheme: 'https', host: 'open.audio' },
  ],
  [
    'https://open.audio/channels/%40alice%40tanukitunes.com/episodes',
    'remote-channel',
    { name: 'alice', domain: 'tanukitunes.com', scheme: 'https', host: 'open.audio' },
  ],
  [
    'http://example.org/channels/alice@tanukitunes.com',
    'remote-channel',
    { name: 'alice', domain: 'tanukitunes.com', scheme: 'http', host: 'example.org' },
  ],
  [
    'https://example.org/channels/alice@remote.example%2Fx',
    'channel',
    { channel: 'alice@remote.example/x', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://open.audio/channels/@alice',
    'channel',
    { channel: '@alice', scheme: 'https', host: 'open.audio' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://open.audio/',
  'https://open.audio/channels/',
  'https://open.audio/library/albums',
]

// A whole-host value that is no hostname, or ends in a dot.
const malformedInstances: Array<string> = [
  'alice:8080',
  '...example.com',
  'a,b.example.com',
  'a~b.example.com',
  `${'a'.repeat(64)}.example.com`,
  'social.example.com.',
]

describe('funkwhale', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a channel feed, which names no platform', () => {
      const value = 'https://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://example.org/channels/alice'

      expect(funkwhale.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the channel feed on the v1 path from a channel page', () => {
      const value = 'https://example.org/channels/alice'
      const params = { channel: 'alice' }
      const expected = 'https://example.org/api/v1/channels/alice/rss'
      const pageFeeds = funkwhale.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should build the channel feed under a root given', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice',
      }
      const expected = 'https://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        channel: 'alice',
      }
      const expected = 'http://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should build the feed of a remote channel on the root given over the page', () => {
      const value = 'https://example.org/channels/alice@example.com'
      const params = {
        scheme: 'https',
        host: 'example.com',
        channel: 'alice',
      }
      const expected = 'https://example.com/api/v1/channels/alice/rss'
      const pageFeeds = funkwhale.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should build the feed of a remote channel over https from its instance', () => {
      const value = {
        instance: 'example.com',
        channel: 'alice',
      }
      const expected = 'https://example.com/api/v1/channels/alice/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it.each(malformedInstances)(
      'should build no feed of a remote channel on the instance %s',
      (instance) => {
        const value = {
          instance,
          channel: 'alice',
        }
        const feedUrl = funkwhale.feeds.getFeedUrl('channel', { values: value })

        expect(feedUrl).toBeUndefined()
      },
    )

    it('should encode a stray percent sign in a channel name', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: '100%',
      }
      const expected = 'https://example.org/api/v1/channels/100%25/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should escape a slash in a channel name', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        channel: 'news/daily',
      }
      const expected = 'https://example.com/api/v1/channels/news%2Fdaily/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should encode a space in a channel name', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice bob',
      }
      const expected = 'https://example.org/api/v1/channels/alice%20bob/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should return undefined for a channel without a host', () => {
      const value = { channel: 'alice' }

      expect(funkwhale.feeds.getFeedUrl('channel', { values: value })).toBeUndefined()
    })

    it('should return undefined for a root without a channel', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }

      expect(funkwhale.feeds.getFeedUrl('channel', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the channel feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.org/api/v1/channels/alice/rss',
        hint: { key: 'funkwhale:channel' },
      }

      expect(funkwhale.feeds.getFeedEntry('channel', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a channel feed over http', () => {
      const value = 'http://example.org/api/v1/channels/alice/rss'

      expect(getMainFeedUrl(value, [funkwhale])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/Channels/alice'
      const options = { base: [] }
      const page = funkwhale.pages.readUrl(value, options)

      expect(page?.key).toBe('channel')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(funkwhale.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(funkwhale.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should build the feed of a remote channel on the instance its page names', () => {
      const value = 'https://open.audio/channels/@alice@tanukitunes.com'
      const options = { isAnyHost: true }
      const expected = 'https://tanukitunes.com/api/v1/channels/alice/rss'
      const page: UrlMatch<string, UrlRow> | undefined = funkwhale.pages.readUrl(value, options)
      const params = {
        scheme: 'https',
        host: page?.values.domain,
        channel: page?.values.name,
      }

      expect(funkwhale.feeds.getFeedUrl('channel', { values: params })).toBe(expected)
    })
  })
})
