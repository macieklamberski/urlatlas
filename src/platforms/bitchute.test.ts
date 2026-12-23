import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bitchute } from './bitchute.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'

const feedClaimUrls = [
  'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  'https://api.bitchute.com/feeds/rss/channel/bob_channel/',
  'https://www.bitchute.com/feeds/rss/channel/alicechannel/',
  'https://old.bitchute.com/feeds/rss/channel/alicechannel/',
  'http://api.bitchute.com/feeds/rss/channel/alicechannel/',
]

const edgeFeedClaimUrls = [
  'https://bitchute.com/feeds/rss/channel/alicechannel/',
  'https://api.bitchute.com/feeds/rss/channel/alicechannel',
  'https://www.bitchute.com/feeds/rss/channel/alicechannel',
  'https://old.bitchute.com/feeds/rss/channel/alicechannel',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.bitchute.com/feeds/rss/channel/alicechannel/',
    'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'http://www.bitchute.com/feeds/rss/channel/alicechannel/',
    'http://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'http://api.bitchute.com/feeds/rss/channel/alicechannel/',
    'http://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'http://old.bitchute.com/feeds/rss/channel/alicechannel/',
    'http://old.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://bitchute.com/feeds/rss/channel/alicechannel/',
    'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'https://api.bitchute.com/feeds/rss/channel/alicechannel',
    'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'https://www.bitchute.com/feeds/rss/channel/alicechannel',
    'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'https://old.bitchute.com/feeds/rss/channel/alicechannel',
    'https://old.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.bitchute.com/channel/example/',
    'channel',
    { host: 'www.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://bitchute.com/channel/example',
    'channel',
    { host: 'bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://old.bitchute.com/channel/example/',
    'channel',
    { host: 'old.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://www.bitchute.com/channel/example/videos/',
    'channel',
    { host: 'www.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://api.bitchute.com/channel/example/',
    'channel',
    { host: 'api.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://api.bitchute.com/feeds/rss/channel/example/',
    'channel',
    { host: 'api.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://www.bitchute.com/feeds/rss/channel/example/',
    'channel',
    { host: 'www.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://old.bitchute.com/feeds/rss/channel/example/',
    'channel',
    { host: 'old.bitchute.com', channel: 'example', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.bitchute.com/Channel/example/',
    'channel',
    { host: 'www.bitchute.com', channel: 'example', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.bitchute.com/channel/',
  'https://www.bitchute.com/video/abc123/',
  'https://www.bitchute.com/',
  'https://example.com/channel/example',
]

describe('bitchute', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the channel hint for %s', (value) => {
      expectFeedHint(bitchute, [value, { key: 'bitchute:channel' }], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.bitchute.com/channel/alicechannel/'

      expect(bitchute.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path that names no channel', () => {
      const value = 'https://api.bitchute.com/feeds/rss/channel/'

      expect(bitchute.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path on another host', () => {
      const value = 'https://example.com/feeds/rss/channel/alicechannel/'

      expect(bitchute.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimUrls)('should return the channel hint for %s', (value) => {
        expectFeedHint(bitchute, [value, { key: 'bitchute:channel' }], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the channel feed on the api host', () => {
      const value = { channel: 'alicechannel' }
      const expected = 'https://api.bitchute.com/feeds/rss/channel/alicechannel/'

      expect(bitchute.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the channel feed with its hint', () => {
      const value = { channel: 'alicechannel' }
      const expected: FeedEntry = {
        uri: 'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
        hint: { key: 'bitchute:channel' },
      }

      expect(bitchute.feeds.getFeedEntry('channel', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the api feed and the www feed that redirects to it', () => {
      const value = { channel: 'alicechannel' }
      const expected: FeedSpellings = {
        uri: [
          'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
          'https://www.bitchute.com/feeds/rss/channel/alicechannel/',
        ],
        hint: { key: 'bitchute:channel' },
      }

      expect(bitchute.feeds.getFeedSpellings('channel', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(bitchute, [value, expected], false)
    })

    it('should keep a feed already on the api host', () => {
      const value = 'https://api.bitchute.com/feeds/rss/channel/alicechannel/'

      expect(getMainFeedUrl(value, [bitchute])).toBe(value)
    })

    it('should keep a feed on old.bitchute.com, which links its own items', () => {
      const value = 'https://old.bitchute.com/feeds/rss/channel/alicechannel/'

      expect(getMainFeedUrl(value, [bitchute])).toBe(value)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(bitchute, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bitchute.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bitchute.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://bitchute.com/Channel/example'
      const page = bitchute.pages.readUrl(value)

      expect(page?.key).toBe('channel')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(bitchute.pages, [value, key, params], true)
      })
    })
  })
})
