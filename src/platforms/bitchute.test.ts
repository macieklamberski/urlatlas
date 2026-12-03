import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bitchute } from './bitchute.js'
import type { FeedMainUrlCase, PageCase, PlayerCase, PlayerMainUrlCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'

const feedClaimUrls = [
  'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  'https://api.bitchute.com/feeds/rss/channel/bob_channel/',
  'https://www.bitchute.com/feeds/rss/channel/alicechannel/',
  'https://old.bitchute.com/feeds/rss/channel/alicechannel/',
  'http://api.bitchute.com/feeds/rss/channel/alicechannel/',
]

const edgeFeedClaimUrls = ['https://bitchute.com/feeds/rss/channel/alicechannel/']

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.bitchute.com/feeds/rss/channel/alicechannel/',
    'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'http://www.bitchute.com/feeds/rss/channel/alicechannel/',
    'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'http://api.bitchute.com/feeds/rss/channel/alicechannel/',
    'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
  [
    'http://old.bitchute.com/feeds/rss/channel/alicechannel/',
    'https://old.bitchute.com/feeds/rss/channel/alicechannel/',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://bitchute.com/feeds/rss/channel/alicechannel/',
    'https://api.bitchute.com/feeds/rss/channel/alicechannel/',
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
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  ['https://www.bitchute.com/embed/0fRr8eQ5hvv8/', 'video', { videoId: '0fRr8eQ5hvv8' }],
  [
    'https://bitchute.com/embed/0fRr8eQ5hvv8/',
    'video',
    { host: 'bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
  [
    'https://www.bitchute.com/video/0fRr8eQ5hvv8/',
    'video',
    { host: 'www.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
  [
    'https://old.bitchute.com/video/0fRr8eQ5hvv8/',
    'video',
    { host: 'old.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
  [
    'https://old.bitchute.com/embed/0fRr8eQ5hvv8/',
    'video',
    { host: 'old.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
  [
    'https://www.bitchute.com/video/0fRr8eQ5hvv8Nk3TzQpW7bXm4/',
    'video',
    { host: 'www.bitchute.com', videoId: '0fRr8eQ5hvv8Nk3TzQpW7bXm4', scheme: 'https' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.bitchute.com/embed/0fRr8eQ5hvv8', 'video', { videoId: '0fRr8eQ5hvv8' }],
  [
    'https://www.bitchute.com/video/0fRr8eQ5hvv8',
    'video',
    { host: 'www.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.bitchute.com/channel/QWCuPAXa5iL2/',
  'https://www.bitchute.com/profile/abcdefghijkl/',
  'https://www.bitchute.com/embed/',
  'https://example.com/embed/0fRr8eQ5hvv8/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.bitchute.com/embed/0fRr8eQ5hvv8/?feature=oembed',
    'https://www.bitchute.com/embed/0fRr8eQ5hvv8/',
  ],
  ['https://bitchute.com/embed/0fRr8eQ5hvv8/', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
  ['https://old.bitchute.com/video/0fRr8eQ5hvv8/', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.bitchute.com/video/0fRr8eQ5hvv8', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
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

    it('should return undefined without a channel', () => {
      const value = {}

      expect(bitchute.feeds.getFeedUrl('channel', { values: value })).toBeUndefined()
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

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(bitchute.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(bitchute.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bitchute.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(bitchute.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(bitchute.embeds, [value, expected], true)
      })
    })
  })

  describe('favicons', () => {
    it('should read the share image as a placeholder', () => {
      const value = 'https://bcfiles.bitchute.com/img/share/bc-sharing.webp'
      const expected = 'placeholder'
      const key = bitchute.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should write the large channel image as the square one', () => {
      const value =
        'https://static-3.bitchute.com/live/channel_images/aBcDeFgH1234/xYz987_large.jpg'
      const expected =
        'https://static-3.bitchute.com/live/channel_images/aBcDeFgH1234/xYz987_medium.jpg'

      expect(bitchute.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
