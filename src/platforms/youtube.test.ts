import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { youtube } from './youtube.js'

const claimedCases: Array<[string, FeedHint]> = [
  [
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  ['https://www.youtube.com/feeds/videos.xml?user=alice', { key: 'youtube:all' }],
  ['http://youtube.com/feeds/videos.xml?user=alice', { key: 'youtube:all' }],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=OLAK5uy_aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456',
    { key: 'youtube:playlist' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    { key: 'youtube:playlist' },
  ],
  [
    'https://youtube.com/Feeds/Videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    { key: 'youtube:playlist' },
  ],
]

const uploadsPlaylistCases: Array<[string, string, string]> = [
  [
    'videos',
    'UULFaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'shorts',
    'UUSHaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'live',
    'UULVaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULVaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'popular-videos',
    'UULPaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULPaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'popular-shorts',
    'UUPSaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUPSaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'popular-live',
    'UUPVaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUPVaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'member-videos',
    'UUMOaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMOaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'member-shorts',
    'UUMSaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMSaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'member-live',
    'UUMVaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMVaBcDeFgHiJkLmNoPqRsTuV',
  ],
]

const mainUrlCases: Array<[string, string]> = [
  [
    'https://youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'http://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'https://youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
  ],
]

describe('youtube', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(youtube.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a feed without a channel or playlist', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed with a watch page list parameter', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?list=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.youtube.com/channel/UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the mobile host', () => {
      const value = 'https://m.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the playlist hint for a curated YouTube Music list', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=RDCLAK5uy_aBcDeFgHiJkLmNoP'
      const expected: FeedHint = { key: 'youtube:playlist' }

      expect(youtube.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a channel feed of an id without the UC prefix', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?channel_id=alice'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed of the Watch Later list', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=WL'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed of a mix', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=RDaBcDeFgHiJk'

      expect(youtube.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel', () => {
      const value = { channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.feeds.getFeedUrl('all', value)).toBe(expected)
    })

    it('should build the legacy feed of a username without a channel', () => {
      const value = { user: 'alice' }
      const expected = 'https://www.youtube.com/feeds/videos.xml?user=alice'

      expect(youtube.feeds.getFeedUrl('all', value)).toBe(expected)
    })

    it('should return undefined for the channel feed without a channel or a username', () => {
      const value = {}

      expect(youtube.feeds.getFeedUrl('all', value)).toBeUndefined()
    })

    it('should build the feed of a playlist', () => {
      const value = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.feeds.getFeedUrl('playlist', value)).toBe(expected)
    })

    it('should encode a playlist value that would change the query', () => {
      const value = { playlistId: 'PL a&b' }
      const expected = 'https://www.youtube.com/feeds/videos.xml?playlist_id=PL%20a%26b'

      expect(youtube.feeds.getFeedUrl('playlist', value)).toBe(expected)
    })

    it.each(uploadsPlaylistCases)(
      'should build the %s feed of the uploads list %s',
      (key, playlistId, expected) => {
        const value = { playlistId }

        expect(youtube.feeds.getFeedUrl(key, value)).toBe(expected)
      },
    )

    it('should return undefined for the channel feed of an id without the UC prefix', () => {
      const value = { channelId: 'alice' }

      expect(youtube.feeds.getFeedUrl('all', value)).toBeUndefined()
    })

    it('should return undefined for the playlist feed of the Watch Later list', () => {
      const value = { playlistId: 'WL' }

      expect(youtube.feeds.getFeedUrl('playlist', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the shorts feed with its hint', () => {
      const value = { playlistId: 'UUSHaBcDeFgHiJkLmNoPqRsTuV' }
      const expected: FeedEntry = {
        uri: 'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
        hint: { key: 'youtube:shorts' },
      }

      expect(youtube.feeds.getFeedEntry('shorts', value)).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the channel feed by channel ID and by username', () => {
      const value = {
        channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV',
        user: 'alice',
      }
      const expected: FeedEntry = {
        uri: [
          'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
          'https://www.youtube.com/feeds/videos.xml?user=alice',
        ],
        hint: { key: 'youtube:all' },
      }

      expect(youtube.feeds.getFeedSpellings('all', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [youtube])).toBe(expected)
    })

    it('should return undefined for a channel feed already on its main URL', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(getMainFeedUrl(value, [youtube])).toBeUndefined()
    })

    it('should return undefined for a legacy user feed, which names no channel ID', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?user=alice'

      expect(getMainFeedUrl(value, [youtube])).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.youtube.com/channel/UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(getMainFeedUrl(value, [youtube])).toBeUndefined()
    })

    it('should return undefined for a channel feed of an id without the UC prefix', () => {
      const value = 'https://youtube.com/feeds/videos.xml?channel_id=alice'

      expect(getMainFeedUrl(value, [youtube])).toBeUndefined()
    })

    it('should return undefined for a playlist feed of the Watch Later list', () => {
      const value = 'https://youtube.com/feeds/videos.xml?playlist_id=WL'

      expect(getMainFeedUrl(value, [youtube])).toBeUndefined()
    })
  })
})
