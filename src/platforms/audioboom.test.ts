import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { audioboom } from './audioboom.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://audioboom.com/channels/5016155.rss', { key: 'audioboom:podcast' }],
  ['http://audioboom.com/channels/5016155.rss', { key: 'audioboom:podcast' }],
  ['https://audioboom.com/playlists/12345.rss', { key: 'audioboom:playlist' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.audioboom.com/channels/5050302.rss', { key: 'audioboom:podcast' }],
  ['http://www.audioboom.com/playlists/12345.rss', { key: 'audioboom:playlist' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://audioboom.com/channels/5016155.rss', 'https://audioboom.com/channels/5016155.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.audioboom.com/channels/5050302.rss', 'https://audioboom.com/channels/5050302.rss'],
  ['http://www.audioboom.com/playlists/12345.rss', 'https://audioboom.com/playlists/12345.rss'],
]

const pageCases: Array<PageCase> = [
  [
    'https://audioboom.com/channels/5016155',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155' },
  ],
  [
    'https://audioboom.com/channels/5016155-daily-news',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155', slug: 'daily-news' },
  ],
  [
    'https://www.audioboom.com/playlists/12345',
    'playlist',
    { scheme: 'https', host: 'www.audioboom.com', playlistId: '12345' },
  ],
  [
    'https://audioboom.com/playlists/12345-best-of',
    'playlist',
    { scheme: 'https', host: 'audioboom.com', playlistId: '12345', slug: 'best-of' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://audioboom.com/Channels/5016155/episodes',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://audioboom.com/channels/daily-news',
  'https://audioboom.com/playlists/best-of',
  'https://audioboom.com/channels',
  'https://audioboom.com/posts/5016155',
  'https://example.com/channels/5016155',
]

const playerCases: Array<PlayerCase> = [
  ['https://embeds.audioboom.com/posts/8388499/embed/v4', 'post', { postId: '8388499' }],
  [
    'https://embeds.audioboom.com/posts/6479208-eddie-jones-england-s-forward-power/embed/v4',
    'post',
    {
      host: 'embeds.audioboom.com',
      postId: '6479208',
      slug: 'eddie-jones-england-s-forward-power',
      version: 'v4',
      scheme: 'https',
    },
  ],
  [
    'https://embeds.audioboom.com/posts/8292430/embed',
    'post',
    { host: 'embeds.audioboom.com', postId: '8292430', scheme: 'https' },
  ],
  [
    'https://audioboom.com/posts/8388499-satyadaka-and-sarvananda-sharing-a-dharma-life/embed',
    'post',
    {
      host: 'audioboom.com',
      postId: '8388499',
      slug: 'satyadaka-and-sarvananda-sharing-a-dharma-life',
      scheme: 'https',
    },
  ],
  [
    'https://audioboom.com/posts/8388499',
    'post',
    { host: 'audioboom.com', postId: '8388499', scheme: 'https' },
  ],
  [
    'https://audioboom.com/posts/8388499-satyadaka-and-sarvananda-sharing-a-dharma-life',
    'post',
    {
      host: 'audioboom.com',
      postId: '8388499',
      slug: 'satyadaka-and-sarvananda-sharing-a-dharma-life',
      scheme: 'https',
    },
  ],
  [
    'https://audioboo.fm/boos/2158735-rty-at-ictedu-conference/embed/v2?eid=AQAAAKtDe1OP8CAA',
    'post',
    {
      host: 'audioboo.fm',
      postId: '2158735',
      slug: 'rty-at-ictedu-conference',
      version: 'v2',
      scheme: 'https',
    },
  ],
  [
    'http://audioboo.fm/boos/1078557-la-minute-gourmande-du-27-novembre-la-faim-on-peut-la-convoquer/embed',
    'post',
    {
      host: 'audioboo.fm',
      postId: '1078557',
      slug: 'la-minute-gourmande-du-27-novembre-la-faim-on-peut-la-convoquer',
      scheme: 'http',
    },
  ],
  [
    'https://audioboo.fm/boos/123456/embed',
    'post',
    { host: 'audioboo.fm', postId: '123456', scheme: 'https' },
  ],
  [
    'https://audioboom.com/boos/2682680',
    'post',
    { host: 'audioboom.com', postId: '2682680', scheme: 'https' },
  ],
  [
    'https://audioboo.fm/boos/2158735-rty-at-ictedu-conference',
    'post',
    { host: 'audioboo.fm', postId: '2158735', slug: 'rty-at-ictedu-conference', scheme: 'https' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://embeds.audioboom.com/posts/8388499/embed/v4/', 'post', { postId: '8388499' }],
]

const refusedPlayerValues: Array<string> = [
  'https://embeds.audioboom.com/posts/joyous-jingles/embed',
  'http://audioboo.fm/boos/10535-test-for-hawai-i-arts-workshop.mp3',
  'https://audioboom.com/channels/news',
  'https://audioboom.com/about',
  'https://boos.audioboo.fm/swf/fullsize_player.swf',
  'https://embeds.audioboom.com/posts/8388499/embed/latest',
  'https://example.com/posts/8388499/embed/v4',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embeds.audioboom.com/posts/6479208-eddie-jones-england-s-forward-power/embed/v4',
    'https://embeds.audioboom.com/posts/6479208/embed/v4',
  ],
  [
    'https://embeds.audioboom.com/posts/8292430/embed',
    'https://embeds.audioboom.com/posts/8292430/embed/v4',
  ],
  [
    'https://audioboom.com/posts/8388499-satyadaka-and-sarvananda-sharing-a-dharma-life',
    'https://embeds.audioboom.com/posts/8388499/embed/v4',
  ],
  [
    'https://audioboo.fm/boos/2158735-rty-at-ictedu-conference/embed/v2?eid=AQAAAKtDe1OP8CAA',
    'https://embeds.audioboom.com/posts/2158735/embed/v4',
  ],
  [
    'http://audioboo.fm/boos/1078557-la-minute-gourmande-du-27-novembre-la-faim-on-peut-la-convoquer/embed',
    'https://embeds.audioboom.com/posts/1078557/embed/v4',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embeds.audioboom.com/posts/8388499/embed/v4/',
    'https://embeds.audioboom.com/posts/8388499/embed/v4',
  ],
]

describe('audioboom', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(audioboom, [value, expected], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://audioboom.com/channels/5016155'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist page', () => {
      const value = 'https://audioboom.com/playlists/12345'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel path under another extension', () => {
      const value = 'https://audioboom.com/channels/5016155.xml'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed extension with no id before it', () => {
      const value = 'https://audioboom.com/channels/.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path outside channels and playlists', () => {
      const value = 'https://audioboom.com/posts/5016155.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/channels/5016155.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = 'https://audioboom.com/channels/5016155-daily-news.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = 'https://audioboom.com/playlists/12345-best-of.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(audioboom, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a channel', () => {
      const value = { channelId: '5016155' }
      const expected = 'https://audioboom.com/channels/5016155.rss'

      expect(audioboom.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a channel id', () => {
      const value = {}

      expect(audioboom.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should build the feed of a playlist', () => {
      const value = { playlistId: '12345' }
      const expected = 'https://audioboom.com/playlists/12345.rss'

      expect(audioboom.feeds.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should return undefined for the playlist feed without a playlist id', () => {
      const value = {}

      expect(audioboom.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = { channelId: '5016155-daily-news' }

      expect(audioboom.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = { playlistId: '12345-best-of' }

      expect(audioboom.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(audioboom, [value, expected], false)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://audioboom.com/channels/5016155.rss'

      expect(getMainFeedUrl(value, [audioboom])).toBe(value)
    })

    it('should keep a playlist feed already on its main URL', () => {
      const value = 'https://audioboom.com/playlists/12345.rss'

      expect(getMainFeedUrl(value, [audioboom])).toBe(value)
    })

    it('should return undefined for a podcast feed with a trailing slash', () => {
      const value = 'http://www.audioboom.com/channels/5016155.rss/'

      expect(getMainFeedUrl(value, [audioboom])).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'http://www.audioboom.com/channels/5016155'

      expect(getMainFeedUrl(value, [audioboom])).toBeUndefined()
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = 'http://www.audioboom.com/channels/5016155-daily-news.rss'

      expect(getMainFeedUrl(value, [audioboom])).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = 'http://www.audioboom.com/playlists/12345-best-of.rss'

      expect(getMainFeedUrl(value, [audioboom])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(audioboom, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://audioboom.com/Channels/5071123'
      const expected = 'channel'
      const page = audioboom.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(audioboom.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(audioboom.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(audioboom.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(audioboom.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(audioboom.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(audioboom.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(audioboom.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(audioboom.embeds, [value, expected], true)
      })
    })
  })
})
