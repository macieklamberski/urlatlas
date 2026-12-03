import { describe, expect, it } from 'bun:test'
import type { FaviconEntry, FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { dailymotion } from './dailymotion.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.dailymotion.com/rss/trending', { key: 'dailymotion:trending' }],
  ['https://www.dailymotion.com/rss/playlist/x5rwtk', { key: 'dailymotion:playlist' }],
  ['https://www.dailymotion.com/rss/search/cats', { key: 'dailymotion:search' }],
  ['https://www.dailymotion.com/rss/channel/news', { key: 'dailymotion:channel' }],
  ['https://www.dailymotion.com/rss/alicetv', { key: 'dailymotion:videos' }],
  ['https://www.dailymotion.com/rss/group/12345/1', { key: 'dailymotion:group' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.dailymotion.com/rss/user/CarolNews', 'https://www.dailymotion.com/rss/CarolNews'],
  ['http://www.dailymotion.com/rss/alicetv', 'https://www.dailymotion.com/rss/alicetv'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://dailymotion.com/rss/alicetv', 'https://www.dailymotion.com/rss/alicetv'],
]

const pageCases: Array<PageCase> = [
  ['https://www.dailymotion.com/user/france24', 'user', { username: 'france24' }],
  ['https://www.dailymotion.com/bfmtv', 'user', { username: 'bfmtv' }],
  ['https://www.dailymotion.com/BFMTV', 'user', { username: 'BFMTV' }],
  ['https://www.dailymotion.com/playlist/x7vjjm', 'playlist', { id: 'x7vjjm' }],
  ['https://www.dailymotion.com/video/x7tgad0', 'video', { id: 'x7tgad0' }],
  [
    'https://www.dailymotion.com/video/x7tgad0_some-title',
    'video',
    { id: 'x7tgad0', slug: 'some-title' },
  ],
  [
    'https://www.dailymotion.com/playlist/X7VJJM_BFM-Story_bfm-story',
    'playlist',
    { id: 'X7VJJM_BFM-Story_bfm-story' },
  ],
  ['https://www.dailymotion.com/playlist/x', 'playlist', { id: 'x' }],
  ['https://www.dailymotion.com/channel/news', 'channel', { channel: 'news' }],
  ['https://www.dailymotion.com/channel/a', 'channel', { channel: 'a' }],
  ['https://www.dailymotion.com/search/cats', 'search', { query: 'cats' }],
  ['https://www.dailymotion.com/', 'trending', {}],
  ['https://www.dailymotion.com/trending', 'trending', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://dailymotion.com/nasa', 'user', { username: 'nasa' }],
  ['https://www.dailymotion.com/bfmtv/', 'user', { username: 'bfmtv' }],
  ['https://www.dailymotion.com/Trending/', 'trending', {}],
  ['https://www.dailymotion.com/Trending', 'trending', {}],
  ['https://www.dailymotion.com/trending/', 'trending', {}],
  ['https://www.dailymotion.com/Playlist/x7vjjm', 'playlist', { id: 'x7vjjm' }],
  ['https://www.dailymotion.com/Channel/news', 'channel', { channel: 'news' }],
  ['https://www.dailymotion.com/Search/cats', 'search', { query: 'cats' }],
]

const refusedPageValues: Array<string> = [
  'https://www.dailymotion.com/us',
  'https://www.dailymotion.com/FR',
  'https://www.dailymotion.com/us/',
  'https://www.dailymotion.com/playlist/xdf7sa.old',
  'https://www.dailymotion.com/channel/news.tv',
  'https://example.com/bfmtv',
  'https://example.com/dailymotion',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  ['https://dai.ly/x7tgad0', 'video', { id: 'x7tgad0' }],
  [
    'https://dailymotion.fr/fr/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.fr', language: 'fr', id: 'x7tgad0' },
  ],
  [
    'https://dailymotion.com/playlist/x6zqmk_some-playlist',
    'playlist',
    { scheme: 'https', host: 'dailymotion.com', id: 'x6zqmk', slug: 'some-playlist' },
  ],
  ['https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0', 'video', { id: 'x7tgad0' }],
  ['https://geo.dailymotion.com/player.html?video=x7tgad0', 'video', { id: 'x7tgad0' }],
  [
    'https://geo.dailymotion.com/player/xm0u7.html?video=x7tgad0',
    'video',
    { player: 'xm0u7', id: 'x7tgad0' },
  ],
  ['https://geo.dailymotion.com/player.html?playlist=x6zqmk', 'playlist', { id: 'x6zqmk' }],
  [
    'https://geo.dailymotion.com/player.html?playlist=x6zqmk_some-playlist',
    'playlist',
    { id: 'x6zqmk', slug: 'some-playlist' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.dailymotion.com/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/video/x7tgad0_some-title',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0', slug: 'some-title' },
  ],
  [
    'https://www.dailymotion.com/fra/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', language: 'fra', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed?video=x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/?video=x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0/',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/playlist/x6zqmk',
    'playlist',
    { scheme: 'https', host: 'dailymotion.com', id: 'x6zqmk' },
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.fr/embed/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.fr', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0_some-title',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0', slug: 'some-title' },
  ],
  [
    'https://www.dailymotion.com/embed/fr/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', language: 'fr', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/us/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', language: 'us', id: 'x7tgad0' },
  ],
  [
    'http://www.dailymotion.com/swf/video/x7tgad0',
    'video',
    { scheme: 'http', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0?playlist=x6zqmk',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0', playlist: 'x6zqmk' },
  ],
  [
    'https://www.dailymotion.com/embed/fr/playlist/x6zqmk',
    'playlist',
    { scheme: 'https', host: 'dailymotion.com', language: 'fr', id: 'x6zqmk' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.dailymotion.com/embed/tag/x7tgad0',
  'https://www.dailymotion.de/embed/video/x7tgad0',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://kids.dailymotion.com/embed/video/xr3psq',
    'https://geo.dailymotion.com/player/xpiw2.html?video=xr3psq',
  ],
  [
    'http://beta.dailymotion.com/swf/x56g0s',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x56g0s',
  ],
  ['https://dai.ly/x7tgad0', 'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0'],
  [
    'https://geo.dailymotion.com/player.html?video=x7tgad0&startTime=42&utm_source=feed',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0&startTime=42',
  ],
  [
    'https://geo.dailymotion.com/player.html?playlist=x6zqmk_some-playlist',
    'https://geo.dailymotion.com/player/xpiw2.html?playlist=x6zqmk',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://www.dailymotion.com/swf/x56g0s&v3=1&related=1',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x56g0s',
  ],
  [
    'http://www.dailymotion.com/swf/xapwti&amp;related=0',
    'https://geo.dailymotion.com/player/xpiw2.html?video=xapwti',
  ],
  [
    'http://www.dailymotion.com/swf/video/xcv6dv&related=1',
    'https://geo.dailymotion.com/player/xpiw2.html?video=xcv6dv',
  ],
  [
    'http://www.dailymotion.com/swf/video/xjck8j&quot;',
    'https://geo.dailymotion.com/player/xpiw2.html?video=xjck8j',
  ],
  [
    'https://www.dailymotion.com/video/x7tgad0_some-title?playlist=x6zqmk',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0&playlist=x6zqmk',
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0',
  ],
]

describe('dailymotion', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(dailymotion, [value, expected], false)
    })

    it('should return the videos hint for a user feed with an underscore', () => {
      const value = 'https://www.dailymotion.com/rss/bob_official'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a feed on the host without www', () => {
      const value = 'https://dailymotion.com/rss/alicetv'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a feed over http', () => {
      const value = 'http://www.dailymotion.com/rss/alicetv'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a feed with a trailing slash', () => {
      const value = 'https://www.dailymotion.com/rss/alicetv/'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a videos feed with a capitalized route', () => {
      const value = 'https://www.dailymotion.com/RSS/alicetv'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the videos hint for a legacy user feed', () => {
      const value = 'https://www.dailymotion.com/rss/user/CarolNews'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a legacy user feed with a page', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice/1'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a legacy user feed with a page and a trailing slash', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice/1/'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a legacy user feed with enclosures', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice/1?withEnclosure=1'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a playlist feed with a capitalized route', () => {
      const value = 'https://www.dailymotion.com/rss/Playlist/x7buf3'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the playlist hint for a playlist feed with a page', () => {
      const value = 'https://www.dailymotion.com/rss/playlist/x5rwtk/1/'
      const expected: FeedHint = { key: 'dailymotion:playlist' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the playlist hint for a paged feed whose id carries a title tail', () => {
      const value = 'https://www.dailymotion.com/rss/playlist/x5rwtk_example/1/'
      const expected: FeedHint = { key: 'dailymotion:playlist' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the search hint for a sorted search feed in one language', () => {
      const value = 'https://www.dailymotion.com/rss/relevance/lang/es/search/cats/0?af=1'
      const expected: FeedHint = { key: 'dailymotion:search' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the search hint for a sorted search feed with a trailing slash', () => {
      const value = 'https://www.dailymotion.com/rss/relevance/lang/es/search/cats/0/?af=1'
      const expected: FeedHint = { key: 'dailymotion:search' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the group hint for a group feed with enclosures', () => {
      const value = 'https://www.dailymotion.com/rss/group/12345/1?withEnclosure=1'
      const expected: FeedHint = { key: 'dailymotion:group' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a search feed under a code that names no language', () => {
      const value = 'https://www.dailymotion.com/rss/relevance/lang/xx/search/cats/0'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed without a page', () => {
      const value = 'https://www.dailymotion.com/rss/group/12345'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the channel hint for a channel with a hyphen', () => {
      const value = 'https://www.dailymotion.com/rss/channel/kids-tv'
      const expected: FeedHint = { key: 'dailymotion:channel' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a channel with a dot', () => {
      const value = 'https://www.dailymotion.com/rss/channel/news.tv'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the videos hint for a username of three characters', () => {
      const value = 'https://www.dailymotion.com/rss/bob'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a username of two characters', () => {
      const value = 'https://www.dailymotion.com/rss/fr'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'https://www.dailymotion.com/rss/robots.txt'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a legacy user feed with a dot in the username', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice.tv/1'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.dailymotion.com/alicetv'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist page', () => {
      const value = 'https://www.dailymotion.com/playlist/x5rwtk'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a video page', () => {
      const value = 'https://www.dailymotion.com/video/x8abc12'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path alone', () => {
      const value = 'https://www.dailymotion.com/rss'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another subdomain', () => {
      const value = 'https://games.dailymotion.com/rss/alicetv'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss/alicetv'

      expect(dailymotion.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the trending feed', () => {
      const value = 'trending'
      const expected = 'https://www.dailymotion.com/rss/trending'

      expect(dailymotion.feeds.getFeedUrl(value)).toBe(expected)
    })

    it('should build the videos feed of a user', () => {
      const value = { username: 'alicetv' }
      const expected = 'https://www.dailymotion.com/rss/alicetv'

      expect(dailymotion.feeds.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should build the playlist feed', () => {
      const value = { id: 'x7vjjm' }
      const expected = 'https://www.dailymotion.com/rss/playlist/x7vjjm'

      expect(dailymotion.feeds.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should build the channel feed', () => {
      const value = { channel: 'news' }
      const expected = 'https://www.dailymotion.com/rss/channel/news'

      expect(dailymotion.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should build the search feed', () => {
      const value = { query: 'cats' }
      const expected = 'https://www.dailymotion.com/rss/search/cats'

      expect(dailymotion.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should encode a space in a search query', () => {
      const value = { query: 'funny cats' }
      const expected = 'https://www.dailymotion.com/rss/search/funny%20cats'

      expect(dailymotion.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should encode a slash and a question mark in a search query', () => {
      const value = { query: 'cats/dogs?' }
      const expected = 'https://www.dailymotion.com/rss/search/cats%2Fdogs%3F'

      expect(dailymotion.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the group feed with its page', () => {
      const value = {
        id: '12345',
        page: '1',
      }
      const expected = 'https://www.dailymotion.com/rss/group/12345/1'

      expect(dailymotion.feeds.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should return undefined for a group feed without a page', () => {
      const value = { id: '12345' }

      expect(dailymotion.feeds.getFeedUrl('group', { values: value })).toBeUndefined()
    })

    it('should return undefined for a videos feed without a username', () => {
      const value = {}

      expect(dailymotion.feeds.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for a videos feed of a username of two characters', () => {
      const value = { username: 'fr' }

      expect(dailymotion.feeds.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for a channel feed of a channel with a dot', () => {
      const value = { channel: 'news.tv' }

      expect(dailymotion.feeds.getFeedUrl('channel', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the playlist feed with its hint', () => {
      const value = { id: 'x7vjjm' }
      const expected: FeedEntry = {
        uri: 'https://www.dailymotion.com/rss/playlist/x7vjjm',
        hint: { key: 'dailymotion:playlist' },
      }

      expect(dailymotion.feeds.getFeedEntry('playlist', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the videos feed and its legacy user spelling', () => {
      const value = { username: 'alicetv' }
      const expected: FeedSpellings = {
        uri: [
          'https://www.dailymotion.com/rss/alicetv',
          'https://www.dailymotion.com/rss/user/alicetv',
        ],
        hint: { key: 'dailymotion:videos' },
      }

      expect(dailymotion.feeds.getFeedSpellings('videos', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(dailymotion, [value, expected], false)
    })

    it('should keep the videos feed itself', () => {
      const value = 'https://www.dailymotion.com/rss/alicetv'

      expect(getMainFeedUrl(value, [dailymotion])).toBe(value)
    })

    it('should keep a legacy user feed with a page, which is its own feed', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice/1'

      expect(getMainFeedUrl(value, [dailymotion])).toBe(value)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.dailymotion.com/alicetv'

      expect(getMainFeedUrl(value, [dailymotion])).toBeUndefined()
    })

    it('should return undefined for a legacy user feed of a username of two characters', () => {
      const value = 'https://www.dailymotion.com/rss/user/fr'

      expect(getMainFeedUrl(value, [dailymotion])).toBeUndefined()
    })

    it('should return undefined for a channel with a dot on the host without www', () => {
      const value = 'https://dailymotion.com/rss/channel/news.tv'

      expect(getMainFeedUrl(value, [dailymotion])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(dailymotion, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(dailymotion.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(dailymotion.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.dailymotion.com/User/france24'
      const page = dailymotion.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(dailymotion.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(dailymotion.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(dailymotion.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(dailymotion.embeds, [value, expected], false)
    })

    it('should build the player of a video', () => {
      const value = { id: 'x7tgad0' }
      const expected = 'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0'

      expect(dailymotion.embeds.buildUrl('video', value)).toBe(expected)
    })

    it('should build the player of a playlist', () => {
      const value = { id: 'x6zqmk' }
      const expected = 'https://geo.dailymotion.com/player/xpiw2.html?playlist=x6zqmk'

      expect(dailymotion.embeds.buildUrl('playlist', value)).toBe(expected)
    })

    it('should build the player from the values of a playlist page', () => {
      const value = dailymotion.pages.readUrl('https://www.dailymotion.com/playlist/x6zqmk')?.values
      const expected = 'https://geo.dailymotion.com/player/xpiw2.html?playlist=x6zqmk'

      expect(dailymotion.embeds.buildUrl('playlist', value)).toBe(expected)
    })

    it.todo('should read a start time written as start', () => {
      // `/embed/video/x7tgad0?start=42` starts where `startTime=42` does. A row cannot rename the
      // parameter, so the main URL drops it.
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(dailymotion.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(dailymotion.embeds, [value, expected], true)
      })
    })
  })

  describe('favicons', () => {
    it('should build the API URL of a user with its pointer', () => {
      const value = { username: 'dailymotion' }
      const expected: FaviconEntry = {
        uri: 'https://api.dailymotion.com/user/dailymotion?fields=avatar_720_url',
        key: 'api',
        pointers: ['/avatar_720_url'],
      }

      expect(dailymotion.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should build the API URL of a playlist with a pointer to its dotted key', () => {
      const value = { id: 'x6hynp' }
      const expected: FaviconEntry = {
        uri: 'https://api.dailymotion.com/playlist/x6hynp?fields=owner.avatar_720_url',
        key: 'api',
        pointers: ['/owner.avatar_720_url'],
      }

      expect(dailymotion.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should read the generic silhouette as a placeholder', () => {
      const value = 'https://s1.dmcdn.net/d/5000002HraHpp/720x720'
      const expected = 'placeholder'
      const key = dailymotion.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should not read an uploaded avatar', () => {
      const value = 'https://s1.dmcdn.net/u/QIeO1h3O8dH9GPIR/720x720'

      expect(dailymotion.favicons.readUrl(value)).toBeUndefined()
    })
  })
})
