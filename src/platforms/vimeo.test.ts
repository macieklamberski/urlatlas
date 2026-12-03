import { describe, expect, it } from 'bun:test'
import type { FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { vimeo } from './vimeo.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://vimeo.com/alice/videos/rss', { key: 'vimeo:videos' }],
  ['https://vimeo.com/user12345/videos/all/rss', { key: 'vimeo:videos' }],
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
  ['http://vimeo.com/groups/example/videos/rss', 'https://vimeo.com/groups/example/videos/rss'],
  ['http://vimeo.com/album/12345/rss', 'https://vimeo.com/album/12345/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.vimeo.com/alice/videos/all/rss', 'https://vimeo.com/alice/videos/rss'],
  ['http://www.vimeo.com/alice/videos/rss', 'https://vimeo.com/alice/videos/rss'],
  ['https://www.vimeo.com/alice/likes/rss', 'https://vimeo.com/alice/likes/rss'],
  [
    'https://www.vimeo.com/channels/staffpicks/videos/rss',
    'https://vimeo.com/channels/staffpicks/videos/rss',
  ],
]

const feedMainUrls = [
  'https://vimeo.com/alice/videos/rss',
  'https://vimeo.com/alice/likes/rss',
  'https://vimeo.com/channels/staffpicks/videos/rss',
  'https://vimeo.com/groups/example/videos/rss',
  'https://vimeo.com/album/12345/rss',
]

const feedLeftAloneUrls = [
  'https://vimeo.com/showcase/12345/rss',
  'https://vimeo.com/alice',
  'https://example.com/alice/videos/rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://vimeo.com/channels/staffpicks',
    'channel',
    { scheme: 'https', host: 'vimeo.com', channel: 'staffpicks' },
  ],
  [
    'https://vimeo.com/groups/animation',
    'group',
    { scheme: 'https', host: 'vimeo.com', group: 'animation' },
  ],
  [
    'https://vimeo.com/album/12345',
    'album',
    { scheme: 'https', host: 'vimeo.com', albumId: '12345' },
  ],
  [
    'https://vimeo.com/album/not-a-number',
    'album',
    { scheme: 'https', host: 'vimeo.com', albumId: 'not-a-number' },
  ],
  [
    'https://vimeo.com/showcase/not-a-number',
    'album',
    { scheme: 'https', host: 'vimeo.com', albumId: 'not-a-number' },
  ],
  [
    'http://www.vimeo.com/alice/videos',
    'user',
    { scheme: 'http', host: 'www.vimeo.com', username: 'alice' },
  ],
  [
    'https://vimeo.com/channels',
    'user',
    { scheme: 'https', host: 'vimeo.com', username: 'channels' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://vimeo.com/Channels/staffpicks/videos',
    'channel',
    { scheme: 'https', host: 'vimeo.com', channel: 'staffpicks' },
  ],
  [
    'https://vimeo.com/Showcase/12345/video/678',
    'album',
    { scheme: 'https', host: 'vimeo.com', albumId: '12345' },
  ],
  [
    'https://vimeo.com/alice/Likes',
    'likes',
    { host: 'vimeo.com', username: 'alice', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://vimeo.com/123456789',
  'https://vimeo.com/123456789/likes',
  'https://vimeo.com',
  'https://example.com/alice',
]

const playerCases: Array<PlayerCase> = [
  ['https://player.vimeo.com/video/76979871', 'video', { id: '76979871' }],
  [
    'https://player.vimeo.com/video/76979871?h=a52724358e',
    'video',
    { id: '76979871', h: 'a52724358e' },
  ],
  ['https://player.vimeo.com/video/76979871?loop=1', 'video', { id: '76979871', loop: '1' }],
  ['https://player2.vimeo.com/video/242463839', 'video', { id: '242463839' }],
  ['https://vimeo.com/76979871', 'video', { id: '76979871' }],
  ['https://vimeo.com/76979871/a52724358e', 'video', { id: '76979871', h: 'a52724358e' }],
  [
    'https://vimeo.com/channels/documentaryfilm/623446741',
    'video',
    { channel: 'documentaryfilm', id: '623446741' },
  ],
  [
    'https://vimeo.com/groups/motion/videos/1249905592',
    'video',
    { group: 'motion', id: '1249905592' },
  ],
  [
    'https://vimeo.com/showcase/5371408/video/489814615',
    'video',
    { showcaseId: '5371408', id: '489814615' },
  ],
  [
    'https://vimeo.com/album/5371408/video/489814615',
    'video',
    { showcaseId: '5371408', id: '489814615' },
  ],
  ['http://vimeo.com/moogaloop.swf?clip_id=76979871', 'video', { id: '76979871' }],
  [
    'http://vimeo.com/moogaloop.swf?clip_id=76979871&force_embed=1&server=vimeo.com&color=00adef',
    'video',
    { id: '76979871' },
  ],
  ['https://vimeo.com/showcase/5371408/embed', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/showcase/5371408', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/album/5371408/embed', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/album/5371408', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/event/4250496/embed', 'event', { eventId: '4250496' }],
  ['https://vimeo.com/event/4250496', 'event', { eventId: '4250496' }],
  ['https://vimeo.com/event/4250496/embed/interaction', 'event', { eventId: '4250496' }],
  [
    'https://vimeo.com/event/4936964/embed/8e4964f838',
    'event',
    { eventId: '4936964', h: '8e4964f838' },
  ],
  ['https://vimeo.com/event/4936964/8e4964f838', 'event', { eventId: '4936964', h: '8e4964f838' }],
  [
    'https://vimeo.com/event/4936964/embed/8e4964f838/interaction',
    'event',
    { eventId: '4936964', h: '8e4964f838' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.vimeo.com/76979871', 'video', { id: '76979871' }],
  ['https://vimeo.com/76979871/', 'video', { id: '76979871' }],
  ['https://player.vimeo.com/video/76979871/', 'video', { id: '76979871' }],
  ['https://vimeo.com/showcase/5371408/', 'showcase', { showcaseId: '5371408' }],
  ['https://vimeo.com/event/4250496/embed/', 'event', { eventId: '4250496' }],
  [
    'http://www.vimeo.com/moogaloop.swf?clip_id=8944133&server=www.vimeo.com',
    'video',
    { id: '8944133' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://vimeo.com/channels/927',
  'https://vimeo.com/groups/195',
  'https://vimeo.com/ondemand/20704',
  'https://vimeo.com/users/152184',
  'https://vimeo.com/manage/videos/76979871',
  'https://vimeo.com/search/76979871',
  'https://vimeo.com/watch/76979871',
  'https://vimeo.com/user/profile',
  'https://vimeo.com/event/22567/chat',
  'https://vimeo.com/event/6084402/embed/schedule',
  'https://vimeo.com/showcase/highlights',
  'https://vimeo.com/76979871/a52724358e%3f',
  'https://player.vimeo.com/event/4250496',
  'https://evil.test/76979871',
  'http://vimeo.com/moogaloop.swf?server=vimeo.com',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://vimeo.com/76979871', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871/a52724358e', 'https://player.vimeo.com/video/76979871?h=a52724358e'],
  [
    'https://player.vimeo.com/video/76979871?loop=1&color=ff0000',
    'https://player.vimeo.com/video/76979871?loop=1',
  ],
  [
    'https://player.vimeo.com/video/76979871?utm_source=feed',
    'https://player.vimeo.com/video/76979871',
  ],
  ['https://player.vimeo.com/video/39880751#t=64', 'https://player.vimeo.com/video/39880751#t=64'],
  ['https://player2.vimeo.com/video/242463839', 'https://player.vimeo.com/video/242463839'],
  [
    'https://vimeo.com/channels/documentaryfilm/623446741',
    'https://player.vimeo.com/video/623446741',
  ],
  [
    'https://vimeo.com/groups/motion/videos/1249905592',
    'https://player.vimeo.com/video/1249905592',
  ],
  ['https://vimeo.com/album/5371408/video/489814615', 'https://player.vimeo.com/video/489814615'],
  [
    'http://vimeo.com/moogaloop.swf?clip_id=76979871&force_embed=1&server=vimeo.com&color=00adef',
    'https://player.vimeo.com/video/76979871',
  ],
  ['https://vimeo.com/album/5371408', 'https://vimeo.com/showcase/5371408/embed'],
  ['https://vimeo.com/showcase/5371408', 'https://vimeo.com/showcase/5371408/embed'],
  ['https://vimeo.com/event/4250496', 'https://vimeo.com/event/4250496/embed'],
  ['https://vimeo.com/event/4250496/embed/interaction', 'https://vimeo.com/event/4250496/embed'],
  [
    'https://vimeo.com/event/3403179/embed?dnt=true&utm_source=newsletter',
    'https://vimeo.com/event/3403179/embed',
  ],
  [
    'https://vimeo.com/event/4936964/8e4964f838',
    'https://vimeo.com/event/4936964/embed/8e4964f838',
  ],
  [
    'https://vimeo.com/event/6069361/embed/26ae1fa0b6/interaction',
    'https://vimeo.com/event/6069361/embed/26ae1fa0b6',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.vimeo.com/76979871', 'https://player.vimeo.com/video/76979871'],
  ['https://vimeo.com/76979871/', 'https://player.vimeo.com/video/76979871'],
  [
    'http://www.vimeo.com/moogaloop.swf?clip_id=8944133&server=www.vimeo.com',
    'https://player.vimeo.com/video/8944133',
  ],
]

describe('vimeo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(vimeo, [value, expected], false)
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

    it('should return the likes hint for a likes feed of a user named as the channels route', () => {
      const value = 'https://vimeo.com/channels/likes/rss'
      const expected: FeedHint = { key: 'vimeo:likes' }

      expect(vimeo.feeds.getFeedHint(value)).toEqual(expected)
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

      expect(vimeo.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should build the feed of a group', () => {
      const value = { group: 'example' }
      const expected = 'https://vimeo.com/groups/example/videos/rss'

      expect(vimeo.feeds.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should build the feed of an album', () => {
      const value = { albumId: '12345' }
      const expected = 'https://vimeo.com/album/12345/rss'

      expect(vimeo.feeds.getFeedUrl('album', { values: value })).toBe(expected)
    })

    it('should build the likes feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://vimeo.com/alice/likes/rss'

      expect(vimeo.feeds.getFeedUrl('likes', { values: value })).toBe(expected)
    })

    it('should build the videos feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://vimeo.com/alice/videos/rss'

      expect(vimeo.feeds.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should encode a space in the username', () => {
      const value = { username: 'alice smith' }
      const expected = 'https://vimeo.com/alice%20smith/videos/rss'

      expect(vimeo.feeds.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should return undefined for the videos feed without a username', () => {
      const value = {}

      expect(vimeo.feeds.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for the album feed of an id that is not digits', () => {
      const value = { albumId: 'holiday' }

      expect(vimeo.feeds.getFeedUrl('album', { values: value })).toBeUndefined()
    })

    it('should return undefined for the videos feed of a username that is digits', () => {
      const value = { username: '123456789' }

      expect(vimeo.feeds.getFeedUrl('videos', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the videos feed under videos and under videos/all', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://vimeo.com/alice/videos/rss', 'https://vimeo.com/alice/videos/all/rss'],
        hint: { key: 'vimeo:videos' },
      }

      expect(vimeo.feeds.getFeedSpellings('videos', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(vimeo, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(vimeo, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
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

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(vimeo, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(vimeo.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(vimeo.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://vimeo.com/Channels/staffpicks'
      const page = vimeo.pages.readUrl(value)

      expect(page?.key).toBe('channel')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(vimeo.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(vimeo.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(vimeo.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(vimeo.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(vimeo.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(vimeo.embeds, [value, expected], true)
      })
    })
  })
})
