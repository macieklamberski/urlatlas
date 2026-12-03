import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { hubzilla } from './hubzilla.js'

const feedValues: Array<string> = [
  'https://example.com/feed/alice',
  'https://example.com/hub/feed/alice',
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.org/channel/alice',
    'channel',
    { channel: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/@alice',
    'channel',
    { channel: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/profile/alice',
    'channel',
    { channel: 'alice', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.org/', 'not-a-url']

describe('hubzilla', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(hubzilla.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice',
      }
      const expected = 'https://example.org/feed/alice'

      expect(hubzilla.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should build the feed of a channel under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['hub'],
        channel: 'alice',
      }
      const expected = 'https://example.org/hub/feed/alice'

      expect(hubzilla.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should encode a space in a channel name', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice example',
      }
      const expected = 'https://example.org/feed/alice%20example'

      expect(hubzilla.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should return undefined for the channel feed without a host', () => {
      const value = { channel: 'alice' }

      expect(hubzilla.feeds.getFeedUrl('channel', { values: value })).toBeUndefined()
    })

    it('should return undefined for the channel feed without a channel', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }

      expect(hubzilla.feeds.getFeedUrl('channel', { values: value })).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the feed at the origin of a channel page', () => {
      const value = 'https://example.org/channel/alice'
      const expected = 'https://example.org/feed/alice'
      const feedUrl = hubzilla.feeds
        .forSite(value)
        ?.getFeedUrl('channel', { values: { channel: 'alice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should return the feed of a channel with its hint', () => {
      const value = 'https://example.org/channel/alice'
      const expected: FeedEntry = {
        uri: 'https://example.org/feed/alice',
        hint: { key: 'hubzilla:channel' },
      }
      const feed = hubzilla.feeds
        .forSite(value)
        ?.getFeedEntry('channel', { values: { channel: 'alice' } })

      expect(feed).toEqual(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/profile/alice'
      const expected = 'http://example.org/feed/alice'
      const feedUrl = hubzilla.feeds
        .forSite(value)
        ?.getFeedUrl('channel', { values: { channel: 'alice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the channel feed without a channel', () => {
      const value = 'https://example.org/'
      const feedUrl = hubzilla.feeds.forSite(value)?.getFeedUrl('channel')

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(hubzilla.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a channel feed over http', () => {
      const value = 'http://example.org/feed/alice'

      expect(getMainFeedUrl(value, [hubzilla])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/Channel/alice'
      const options = { base: [] }
      const expected = 'channel'
      const page = hubzilla.pages.readUrl(value, options)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = hubzilla.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(hubzilla.pages.readUrl(value, options)).toBeUndefined()
    })
  })
})
