import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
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
  ['http://www.dailymotion.com/rss/alicetv', 'http://www.dailymotion.com/rss/alicetv'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://dailymotion.com/rss/alicetv', 'https://www.dailymotion.com/rss/alicetv'],
]

const builtFeedUrls = [
  'https://www.dailymotion.com/rss/user/Euronews-en/2',
  'https://www.dailymotion.com/rss/playlist/x5e4h5/2',
  'https://www.dailymotion.com/rss/relevance/lang/es/search/cats/0',
]

describe('dailymotion', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(dailymotion, [value, expected], false)
    })

    it('should return the videos hint for a user feed with an underscore', () => {
      const value = 'https://www.dailymotion.com/rss/bob_official'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a feed on the host without www', () => {
      const value = 'https://dailymotion.com/rss/alicetv'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a feed over http', () => {
      const value = 'http://www.dailymotion.com/rss/alicetv'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a feed with a trailing slash', () => {
      const value = 'https://www.dailymotion.com/rss/alicetv/'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a videos feed with a capitalized route', () => {
      const value = 'https://www.dailymotion.com/RSS/alicetv'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return the videos hint for a legacy user feed', () => {
      const value = 'https://www.dailymotion.com/rss/user/CarolNews'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a legacy user feed with a page', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice/1'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a legacy user feed with a page and a trailing slash', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice/1/'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a legacy user feed with enclosures', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice/1?withEnclosure=1'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a playlist feed with a capitalized route', () => {
      const value = 'https://www.dailymotion.com/rss/Playlist/x7buf3'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return the playlist hint for a playlist feed with a page', () => {
      const value = 'https://www.dailymotion.com/rss/playlist/x5rwtk/1/'
      const expected: FeedHint = { key: 'dailymotion:playlist' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the playlist hint for a paged feed whose id carries a title tail', () => {
      const value = 'https://www.dailymotion.com/rss/playlist/x5rwtk_example/1/'
      const expected: FeedHint = { key: 'dailymotion:playlist' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the search hint for a sorted search feed in one language', () => {
      const value = 'https://www.dailymotion.com/rss/relevance/lang/es/search/cats/0?af=1'
      const expected: FeedHint = { key: 'dailymotion:search' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the search hint for a sorted search feed with a trailing slash', () => {
      const value = 'https://www.dailymotion.com/rss/relevance/lang/es/search/cats/0/?af=1'
      const expected: FeedHint = { key: 'dailymotion:search' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return the group hint for a group feed with enclosures', () => {
      const value = 'https://www.dailymotion.com/rss/group/12345/1?withEnclosure=1'
      const expected: FeedHint = { key: 'dailymotion:group' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a search feed under a code that names no language', () => {
      const value = 'https://www.dailymotion.com/rss/relevance/lang/xx/search/cats/0'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed without a page', () => {
      const value = 'https://www.dailymotion.com/rss/group/12345'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return the channel hint for a channel with a hyphen', () => {
      const value = 'https://www.dailymotion.com/rss/channel/kids-tv'
      const expected: FeedHint = { key: 'dailymotion:channel' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a channel with a dot', () => {
      const value = 'https://www.dailymotion.com/rss/channel/news.tv'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return the videos hint for a username of three characters', () => {
      const value = 'https://www.dailymotion.com/rss/bob'
      const expected: FeedHint = { key: 'dailymotion:videos' }

      expect(dailymotion.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a username of two characters', () => {
      const value = 'https://www.dailymotion.com/rss/fr'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'https://www.dailymotion.com/rss/robots.txt'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a legacy user feed with a dot in the username', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice.tv/1'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.dailymotion.com/alicetv'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist page', () => {
      const value = 'https://www.dailymotion.com/playlist/x5rwtk'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a video page', () => {
      const value = 'https://www.dailymotion.com/video/x8abc12'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path alone', () => {
      const value = 'https://www.dailymotion.com/rss'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another subdomain', () => {
      const value = 'https://games.dailymotion.com/rss/alicetv'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss/alicetv'

      expect(dailymotion.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(builtFeedUrls)('should build %s back from its values', (value) => {
      const feed = dailymotion.readUrl(value)
      const built = feed && dailymotion.getFeedUrl(feed.key, { values: feed.values })

      expect(built).toBe(value)
    })

    it('should build the trending feed', () => {
      const value = 'trending'
      const expected = 'https://www.dailymotion.com/rss/trending'

      expect(dailymotion.getFeedUrl(value)).toBe(expected)
    })

    it('should build the videos feed of a user', () => {
      const value = { username: 'alicetv' }
      const expected = 'https://www.dailymotion.com/rss/alicetv'

      expect(dailymotion.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should build the playlist feed', () => {
      const value = { id: 'x7vjjm' }
      const expected = 'https://www.dailymotion.com/rss/playlist/x7vjjm'

      expect(dailymotion.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should build the channel feed', () => {
      const value = { channel: 'news' }
      const expected = 'https://www.dailymotion.com/rss/channel/news'

      expect(dailymotion.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should build the search feed', () => {
      const value = { query: 'cats' }
      const expected = 'https://www.dailymotion.com/rss/search/cats'

      expect(dailymotion.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the group feed with its page', () => {
      const value = {
        id: '12345',
        page: '1',
      }
      const expected = 'https://www.dailymotion.com/rss/group/12345/1'

      expect(dailymotion.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should return undefined for a videos feed of a username of two characters', () => {
      const value = { username: 'fr' }

      expect(dailymotion.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for a channel feed of a channel with a dot', () => {
      const value = { channel: 'news.tv' }

      expect(dailymotion.getFeedUrl('channel', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the playlist feed with its hint', () => {
      const value = { id: 'x7vjjm' }
      const expected: FeedEntry = {
        uri: 'https://www.dailymotion.com/rss/playlist/x7vjjm',
        hint: { key: 'dailymotion:playlist' },
      }

      expect(dailymotion.getFeedEntry('playlist', { values: value })).toEqual(expected)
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

      expect(dailymotion.getFeedSpellings('videos', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(dailymotion, [value, expected], false)
    })

    it('should keep the videos feed itself', () => {
      const value = 'https://www.dailymotion.com/rss/alicetv'

      expect(dailymotion.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a legacy user feed with a page, which is its own feed', () => {
      const value = 'https://www.dailymotion.com/rss/user/alice/1'

      expect(dailymotion.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.dailymotion.com/alicetv'

      expect(dailymotion.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a legacy user feed of a username of two characters', () => {
      const value = 'https://www.dailymotion.com/rss/user/fr'

      expect(dailymotion.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a channel with a dot on the host without www', () => {
      const value = 'https://dailymotion.com/rss/channel/news.tv'

      expect(dailymotion.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(dailymotion, [value, expected], true)
      })
    })
  })
})
