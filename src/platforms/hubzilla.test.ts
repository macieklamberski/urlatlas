import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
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
    { channel: 'alice', root: 'https://example.org' },
  ],
  ['https://example.org/@alice', 'channel', { channel: 'alice', root: 'https://example.org' }],
  [
    'https://example.org/Channel/alice',
    'channel',
    { channel: 'alice', root: 'https://example.org' },
  ],
  [
    'https://example.org/profile/alice',
    'channel',
    { channel: 'alice', root: 'https://example.org' },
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
        root: 'https://example.org',
        channel: 'alice',
      }
      const expected = 'https://example.org/feed/alice'

      expect(hubzilla.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should build the feed of a channel under a root with a base path', () => {
      const value = {
        root: 'https://example.org/hub',
        channel: 'alice',
      }
      const expected = 'https://example.org/hub/feed/alice'

      expect(hubzilla.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should encode a space in a channel name', () => {
      const value = {
        root: 'https://example.org',
        channel: 'alice example',
      }
      const expected = 'https://example.org/feed/alice%20example'

      expect(hubzilla.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should return undefined for the channel feed without a root', () => {
      const value = { channel: 'alice' }

      expect(hubzilla.feeds.getFeedUrl('channel', value)).toBeUndefined()
    })

    it('should return undefined for the channel feed without a channel', () => {
      const value = { root: 'https://example.org' }

      expect(hubzilla.feeds.getFeedUrl('channel', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the feed at the origin of a channel page', () => {
      const value = 'https://example.org/channel/alice'
      const expected = 'https://example.org/feed/alice'
      const feedUrl = hubzilla.feeds.forUrl(value)?.getFeedUrl('channel', { channel: 'alice' })

      expect(feedUrl).toBe(expected)
    })

    it('should return the feed of a channel with its hint', () => {
      const value = 'https://example.org/channel/alice'
      const expected: FeedEntry = {
        uri: 'https://example.org/feed/alice',
        hint: { key: 'hubzilla:channel' },
      }
      const feed = hubzilla.feeds.forUrl(value)?.getFeedEntry('channel', { channel: 'alice' })

      expect(feed).toEqual(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/profile/alice'
      const expected = 'http://example.org/feed/alice'
      const feedUrl = hubzilla.feeds.forUrl(value)?.getFeedUrl('channel', { channel: 'alice' })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the channel feed without a channel', () => {
      const value = 'https://example.org/'
      const feedUrl = hubzilla.feeds.forUrl(value)?.getFeedUrl('channel', {})

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(hubzilla.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a channel feed over http', () => {
      const value = 'http://example.org/feed/alice'

      expect(getMainFeedUrl(value, [hubzilla])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { root: new URL(value).origin }
        const page: UrlMatch<string, UrlRow> | undefined = hubzilla.pages.read(value, options)

        expect(page?.key).toBe(key)
        expect(page?.params).toEqual(params)
      },
    )

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { root: URL.canParse(value) ? new URL(value).origin : '' }

      expect(hubzilla.pages.read(value, options)).toBeUndefined()
    })
  })
})
