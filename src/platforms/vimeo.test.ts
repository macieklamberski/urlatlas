import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { vimeo } from './vimeo.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://vimeo.com/alice/videos/rss', { key: 'vimeo:videos' }],
  ['http://www.vimeo.com/alice/videos/rss', { key: 'vimeo:videos' }],
  ['https://vimeo.com/user12345/videos/all/rss', { key: 'vimeo:videos' }],
  ['https://vimeo.com/alice/likes/rss', { key: 'vimeo:likes' }],
  ['https://vimeo.com/channels/staffpicks/videos/rss', { key: 'vimeo:channel' }],
  ['https://vimeo.com/channels/12345/videos/rss', { key: 'vimeo:channel' }],
  ['https://vimeo.com/groups/example/videos/rss', { key: 'vimeo:group' }],
  ['https://vimeo.com/album/12345/rss', { key: 'vimeo:album' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://vimeo.com/user12345/videos/all/rss', 'https://vimeo.com/user12345/videos/rss'],
  ['http://www.vimeo.com/alice/videos/all/rss', 'https://vimeo.com/alice/videos/rss'],
  ['http://www.vimeo.com/alice/videos/rss', 'https://vimeo.com/alice/videos/rss'],
  ['https://www.vimeo.com/alice/likes/rss', 'https://vimeo.com/alice/likes/rss'],
  [
    'https://www.vimeo.com/channels/staffpicks/videos/rss',
    'https://vimeo.com/channels/staffpicks/videos/rss',
  ],
  ['http://vimeo.com/groups/example/videos/rss', 'https://vimeo.com/groups/example/videos/rss'],
  ['http://vimeo.com/album/12345/rss', 'https://vimeo.com/album/12345/rss'],
]

const leftAloneUrls = [
  'https://vimeo.com/alice/videos/rss',
  'https://vimeo.com/alice/likes/rss',
  'https://vimeo.com/channels/staffpicks/videos/rss',
  'https://vimeo.com/groups/example/videos/rss',
  'https://vimeo.com/album/12345/rss',
  'https://vimeo.com/showcase/12345/rss',
  'https://vimeo.com/alice',
  'https://example.com/alice/videos/rss',
]

describe('vimeo', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(vimeo.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a showcase feed', () => {
      const value = 'https://vimeo.com/showcase/12345/rss'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog feed', () => {
      const value = 'https://vimeo.com/blog/feed.xml'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://vimeo.com/alice'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the videos page of a user', () => {
      const value = 'https://vimeo.com/alice/videos'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://vimeo.com/channels/staffpicks'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the player host', () => {
      const value = 'https://player.vimeo.com/alice/videos/rss'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice/videos/rss'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an album feed of an id that is not digits', () => {
      const value = 'https://vimeo.com/album/holiday/rss'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a videos feed under a video id', () => {
      const value = 'https://vimeo.com/123456789/videos/rss'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a likes feed under a video id', () => {
      const value = 'https://vimeo.com/123456789/likes/rss'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a likes feed under the channels route', () => {
      const value = 'https://vimeo.com/channels/likes/rss'

      expect(vimeo.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel', () => {
      const value = { channel: 'staffpicks' }
      const expected = 'https://vimeo.com/channels/staffpicks/videos/rss'

      expect(vimeo.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should build the feed of a group', () => {
      const value = { group: 'example' }
      const expected = 'https://vimeo.com/groups/example/videos/rss'

      expect(vimeo.feeds.getFeedUrl('group', value)).toBe(expected)
    })

    it('should build the feed of an album', () => {
      const value = { albumId: '12345' }
      const expected = 'https://vimeo.com/album/12345/rss'

      expect(vimeo.feeds.getFeedUrl('album', value)).toBe(expected)
    })

    it('should build the likes feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://vimeo.com/alice/likes/rss'

      expect(vimeo.feeds.getFeedUrl('likes', value)).toBe(expected)
    })

    it('should build the videos feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://vimeo.com/alice/videos/rss'

      expect(vimeo.feeds.getFeedUrl('videos', value)).toBe(expected)
    })

    it('should encode a space in the username', () => {
      const value = { username: 'alice smith' }
      const expected = 'https://vimeo.com/alice%20smith/videos/rss'

      expect(vimeo.feeds.getFeedUrl('videos', value)).toBe(expected)
    })

    it('should return undefined for the videos feed without a username', () => {
      const value = {}

      expect(vimeo.feeds.getFeedUrl('videos', value)).toBeUndefined()
    })

    it('should return undefined for the album feed of an id that is not digits', () => {
      const value = { albumId: 'holiday' }

      expect(vimeo.feeds.getFeedUrl('album', value)).toBeUndefined()
    })

    it('should return undefined for the videos feed of a username that is digits', () => {
      const value = { username: '123456789' }

      expect(vimeo.feeds.getFeedUrl('videos', value)).toBeUndefined()
    })

    it('should return undefined for the videos feed of the channels route', () => {
      const value = { username: 'channels' }

      expect(vimeo.feeds.getFeedUrl('videos', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the videos feed under videos and under videos/all', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: ['https://vimeo.com/alice/videos/rss', 'https://vimeo.com/alice/videos/all/rss'],
        hint: { key: 'vimeo:videos' },
      }

      expect(vimeo.feeds.getFeedSpellings('videos', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [vimeo])).toBe(expected)
    })

    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [vimeo])).toBeUndefined()
    })

    it('should return undefined for an album feed of an id that is not digits', () => {
      const value = 'http://vimeo.com/album/holiday/rss'

      expect(getMainFeedUrl(value, [vimeo])).toBeUndefined()
    })

    it('should return undefined for a videos feed under a video id', () => {
      const value = 'https://vimeo.com/123456789/videos/all/rss'

      expect(getMainFeedUrl(value, [vimeo])).toBeUndefined()
    })

    it('should return undefined for a videos feed under the channels route', () => {
      const value = 'https://vimeo.com/channels/videos/all/rss'

      expect(getMainFeedUrl(value, [vimeo])).toBeUndefined()
    })
  })
})
