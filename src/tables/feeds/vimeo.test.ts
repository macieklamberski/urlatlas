import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedHint, FeedSpellings } from '../../types.js'
import { vimeo } from './vimeo.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://vimeo.com/alice/videos/rss', { key: 'vimeo:videos' }],
  ['https://vimeo.com/user12345/videos/all/rss', { key: 'vimeo:videos' }],
  ['https://vimeo.com/alice/videos/appears/rss', { key: 'vimeo:appearances' }],
  ['https://vimeo.com/alice/likes/rss', { key: 'vimeo:likes' }],
  ['https://vimeo.com/channels/staffpicks/videos/rss', { key: 'vimeo:channel' }],
  ['https://vimeo.com/channels/12345/videos/rss', { key: 'vimeo:channel' }],
  ['https://vimeo.com/groups/example/videos/rss', { key: 'vimeo:group' }],
  ['https://vimeo.com/album/12345/rss', { key: 'vimeo:album' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.vimeo.com/alice/videos/rss', { key: 'vimeo:videos' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://vimeo.com/user12345/videos/all/rss', 'https://vimeo.com/user12345/videos/rss'],
  ['http://vimeo.com/groups/example/videos/rss', 'http://vimeo.com/groups/example/videos/rss'],
  ['http://vimeo.com/album/12345/rss', 'http://vimeo.com/album/12345/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.vimeo.com/alice/videos/all/rss', 'http://vimeo.com/alice/videos/rss'],
  ['http://www.vimeo.com/alice/videos/rss', 'http://vimeo.com/alice/videos/rss'],
  ['https://www.vimeo.com/alice/likes/rss', 'https://vimeo.com/alice/likes/rss'],
  [
    'https://www.vimeo.com/channels/staffpicks/videos/rss',
    'https://vimeo.com/channels/staffpicks/videos/rss',
  ],
]

const feedLeftAloneUrls = [
  'https://vimeo.com/showcase/12345/rss',
  'https://vimeo.com/alice',
  'https://example.com/alice/videos/rss',
]

describe('vimeo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(vimeo, [value, expected], false)
    })

    it('should return undefined for a showcase feed', () => {
      const value = 'https://vimeo.com/showcase/12345/rss'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog feed', () => {
      const value = 'https://vimeo.com/blog/feed.xml'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://vimeo.com/alice'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the videos page of a user', () => {
      const value = 'https://vimeo.com/alice/videos'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://vimeo.com/channels/staffpicks'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the player host', () => {
      const value = 'https://player.vimeo.com/alice/videos/rss'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice/videos/rss'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an album feed of an id that is not digits', () => {
      const value = 'https://vimeo.com/album/holiday/rss'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a videos feed under a video id', () => {
      const value = 'https://vimeo.com/123456789/videos/rss'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a likes feed under a video id', () => {
      const value = 'https://vimeo.com/123456789/likes/rss'

      expect(vimeo.getFeedHint(value)).toBeUndefined()
    })

    it('should return the likes hint for a likes feed of a user named as the channels route', () => {
      const value = 'https://vimeo.com/channels/likes/rss'
      const expected: FeedHint = { key: 'vimeo:likes' }

      expect(vimeo.getFeedHint(value)).toEqual(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(vimeo, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel', () => {
      const value = { channel: 'staffpicks' }
      const expected = 'https://vimeo.com/channels/staffpicks/videos/rss'

      expect(vimeo.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should build the feed of a group', () => {
      const value = { group: 'example' }
      const expected = 'https://vimeo.com/groups/example/videos/rss'

      expect(vimeo.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should build the feed of an album', () => {
      const value = { albumId: '12345' }
      const expected = 'https://vimeo.com/album/12345/rss'

      expect(vimeo.getFeedUrl('album', { values: value })).toBe(expected)
    })

    it('should build the likes feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://vimeo.com/alice/likes/rss'

      expect(vimeo.getFeedUrl('likes', { values: value })).toBe(expected)
    })

    it('should build the appearances feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://vimeo.com/alice/videos/appears/rss'

      expect(vimeo.getFeedUrl('appearances', { values: value })).toBe(expected)
    })

    it('should build the videos feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://vimeo.com/alice/videos/rss'

      expect(vimeo.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should return undefined for the album feed of an id that is not digits', () => {
      const value = { albumId: 'holiday' }

      expect(vimeo.getFeedUrl('album', { values: value })).toBeUndefined()
    })

    it('should return undefined for the videos feed of a username that is digits', () => {
      const value = { username: '123456789' }

      expect(vimeo.getFeedUrl('videos', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the videos feed under videos and under videos/all', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://vimeo.com/alice/videos/rss', 'https://vimeo.com/alice/videos/all/rss'],
        hint: { key: 'vimeo:videos' },
      }

      expect(vimeo.getFeedSpellings('videos', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(vimeo, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(vimeo.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an album feed of an id that is not digits', () => {
      const value = 'http://vimeo.com/album/holiday/rss'

      expect(vimeo.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a videos feed under a video id', () => {
      const value = 'https://vimeo.com/123456789/videos/all/rss'

      expect(vimeo.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(vimeo, [value, expected], true)
      })
    })
  })
})
