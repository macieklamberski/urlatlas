import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { youtube } from './youtube.js'

const pageHosts: Array<string> = [
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtu.be',
]

type YoutubeKey = Parameters<typeof youtube.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  ['https://www.youtube.com/feeds/videos.xml?user=alice', { key: 'youtube:all' }],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=OLAK5uy_aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456',
    { key: 'youtube:playlist' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    { key: 'youtube:playlist' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:videos' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:shorts' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:live' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UULPaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-videos' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUPSaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-shorts' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUPVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-live' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMOaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-videos' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMSaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-shorts' },
  ],
  [
    'https://www.youtube.com/feeds/videos.xml?playlist_id=UUMVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-live' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  ['https://m.youtube.com/feeds/videos.xml?user=alice', { key: 'youtube:all' }],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=OLAK5uy_aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456',
    { key: 'youtube:playlist' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    { key: 'youtube:playlist' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:all' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:videos' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:shorts' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UULVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:live' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UULPaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-videos' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUPSaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-shorts' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUPVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:popular-live' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUMOaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-videos' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUMSaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-shorts' },
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=UUMVaBcDeFgHiJkLmNoPqRsTuV',
    { key: 'youtube:member-live' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://youtube.com/feeds/videos.xml?user=alice', { key: 'youtube:all' }],
]

const feedUploadsPlaylistCases: Array<[YoutubeKey, string, string]> = [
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

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    'http://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?user=alice',
    'https://www.youtube.com/feeds/videos.xml?user=alice',
  ],
  [
    'https://m.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'https://youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
    'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
  ],
  [
    'http://youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
    'http://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV',
  ],
  [
    'http://youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
    'http://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV',
  ],
]

describe('youtube', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(youtube, [value, expected], false)
    })

    it('should return undefined for a feed without a channel or playlist', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed with a watch page list parameter', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?list=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.youtube.com/channel/UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    it('should return the playlist hint for a curated YouTube Music list', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=RDCLAK5uy_aBcDeFgHiJkLmNoP'
      const expected: FeedHint = { key: 'youtube:playlist' }

      expect(youtube.getFeedHint(value)).toEqual(expected)
    })

    it('should return the channel hint for an uploads list whose channel ID starts with a prefix', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFaBcDeFgHiJkLmNoPqRsT'
      const expected: FeedHint = { key: 'youtube:all' }

      expect(youtube.getFeedHint(value)).toEqual(expected)
    })

    it('should return the videos hint for a videos list whose channel ID starts with a prefix', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFLFaBcDeFgHiJkLmNoPqRsT'
      const expected: FeedHint = { key: 'youtube:videos' }

      expect(youtube.getFeedHint(value)).toEqual(expected)
    })

    it('should return the playlist hint for an uploads prefix in lowercase', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=uulfaBcDeFgHiJkLmNoPqRsTuV'
      const expected: FeedHint = { key: 'youtube:playlist' }

      expect(youtube.getFeedHint(value)).toEqual(expected)
    })

    it('should return the playlist hint for a UU list longer than a channel ID', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuVw'
      const expected: FeedHint = { key: 'youtube:playlist' }

      expect(youtube.getFeedHint(value)).toEqual(expected)
    })

    it('should return the channel hint for a feed that names a channel and an uploads list', () => {
      const value =
        'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV&playlist_id=UULFaBcDeFgHiJkLmNoPqRsTuV'
      const expected: FeedHint = { key: 'youtube:all' }

      expect(youtube.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a channel feed of an id without the UC prefix', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?channel_id=alice'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed of the Watch Later list', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=WL'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a mix of a video', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=RDaBcDeFgHiJk'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    it("should return undefined for a playlist feed of the viewer's own mix", () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?playlist_id=RDMM'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed with its path in another letter case', () => {
      const value =
        'https://youtube.com/Feeds/Videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(youtube, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel', () => {
      const value = { channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the legacy feed of a username without a channel', () => {
      const value = { user: 'alice' }
      const expected = 'https://www.youtube.com/feeds/videos.xml?user=alice'

      expect(youtube.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the feed of a playlist', () => {
      const value = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012'

      expect(youtube.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it.each(feedUploadsPlaylistCases)(
      'should build the %s feed of the uploads list %s',
      (key, playlistId, expected) => {
        const value = { playlistId }

        expect(youtube.getFeedUrl(key, { values: value })).toBe(expected)
      },
    )

    it('should build the channel feed of the uploads list of a channel', () => {
      const value = { playlistId: 'UUaBcDeFgHiJkLmNoPqRsTuV' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it.each(feedUploadsPlaylistCases)(
      'should build the %s feed of a channel as the uploads list %s',
      (key, _playlistId, expected) => {
        const value = { channel: 'aBcDeFgHiJkLmNoPqRsTuV' }

        expect(youtube.getFeedUrl(key, { values: value })).toBe(expected)
      },
    )

    it('should build the channel feed of a channel as its uploads list', () => {
      const value = { channel: 'aBcDeFgHiJkLmNoPqRsTuV' }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?playlist_id=UUaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the feed of a channel given its uploads list too', () => {
      const value = {
        channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV',
        playlistId: 'UUaBcDeFgHiJkLmNoPqRsTuV',
      }
      const expected =
        'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should return undefined for the channel feed of a playlist', () => {
      const value = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }

      expect(youtube.getFeedUrl('all', { values: value })).toBeUndefined()
    })

    it('should return undefined for the playlist feed of the uploads list of a channel', () => {
      const value = { playlistId: 'UUaBcDeFgHiJkLmNoPqRsTuV' }

      expect(youtube.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })

    it('should return undefined for the playlist feed of a videos list', () => {
      const value = { playlistId: 'UULFaBcDeFgHiJkLmNoPqRsTuV' }

      expect(youtube.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })

    it('should return undefined for the videos feed of a shorts list', () => {
      const value = { playlistId: 'UUSHaBcDeFgHiJkLmNoPqRsTuV' }

      expect(youtube.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for the videos feed of a playlist', () => {
      const value = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }

      expect(youtube.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for the channel feed of an id without the UC prefix', () => {
      const value = { channelId: 'alice' }

      expect(youtube.getFeedUrl('all', { values: value })).toBeUndefined()
    })

    it('should return undefined for the playlist feed of the Watch Later list', () => {
      const value = { playlistId: 'WL' }

      expect(youtube.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the shorts feed with its hint', () => {
      const value = { playlistId: 'UUSHaBcDeFgHiJkLmNoPqRsTuV' }
      const expected: FeedEntry = {
        uri: 'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHaBcDeFgHiJkLmNoPqRsTuV',
        hint: { key: 'youtube:shorts' },
      }

      expect(youtube.getFeedEntry('shorts', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it.each(pageHosts)('should return the www channel feed alone on a page of %s', (host) => {
      const value = `https://${host}/`
      const params = { channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV' }
      const expected: FeedSpellings = {
        uri: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
        hint: { key: 'youtube:all' },
      }
      const pageFeeds = youtube.forSite(value)

      expect(pageFeeds?.getFeedSpellings('all', { values: params })).toEqual(expected)
    })

    it.each(pageHosts)('should return the www playlist feed alone on a page of %s', (host) => {
      const value = `https://${host}/`
      const params = { playlistId: 'PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012' }
      const expected: FeedSpellings = {
        uri: 'https://www.youtube.com/feeds/videos.xml?playlist_id=PLaBcDeFgHUU34kLmNoPqRsTuVwXyZ_012',
        hint: { key: 'youtube:playlist' },
      }
      const pageFeeds = youtube.forSite(value)

      expect(pageFeeds?.getFeedSpellings('playlist', { values: params })).toEqual(expected)
    })

    it('should return the channel feed by channel ID alone when the username is known too', () => {
      const value = {
        channelId: 'UCaBcDeFgHiJkLmNoPqRsTuV',
        user: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV',
        hint: { key: 'youtube:all' },
      }

      expect(youtube.getFeedSpellings('all', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(youtube, [value, expected], false)
    })

    it('should keep a channel feed already on its main URL', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a legacy user feed, which names no channel ID, on its own main URL', () => {
      const value = 'https://www.youtube.com/feeds/videos.xml?user=alice'

      expect(youtube.getMainFeedUrl(value)).toBe(value)
    })

    it('should write a legacy user feed on the bare host as its main URL', () => {
      const value = 'http://youtube.com/feeds/videos.xml?user=alice'
      const expected = 'http://www.youtube.com/feeds/videos.xml?user=alice'

      expect(youtube.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.youtube.com/channel/UCaBcDeFgHiJkLmNoPqRsTuV'

      expect(youtube.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed of an id without the UC prefix', () => {
      const value = 'https://youtube.com/feeds/videos.xml?channel_id=alice'

      expect(youtube.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed of the Watch Later list', () => {
      const value = 'https://youtube.com/feeds/videos.xml?playlist_id=WL'

      expect(youtube.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(youtube, [value, expected], true)
      })
    })
  })
})
