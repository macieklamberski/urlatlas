import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { libsyn } from './libsyn.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.libsyn.com/12345/rss', { key: 'libsyn:podcast' }],
  ['http://feeds.libsyn.com/12345/rss', { key: 'libsyn:podcast' }],
  ['https://feeds.libsyn.com/12345', { key: 'libsyn:podcast' }],
  ['https://feeds.libsyn.com/12345/last100', { key: 'libsyn:podcast' }],
  ['https://rss.libsyn.com/shows/12345/destinations/67890.xml', { key: 'libsyn:podcast' }],
  ['https://sites.libsyn.com/12345/rss', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss', { key: 'libsyn:podcast' }],
  ['http://alice.libsyn.com/rss', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss/last150', { key: 'libsyn:podcast' }],
  ['http://alice.libsyn.com/rss/last150', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss/category/Example+Category', { key: 'libsyn:category' }],
  ['https://sites.libsyn.com/12345/rss/category/example_category', { key: 'libsyn:category' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.libsyn.com/12345/', { key: 'libsyn:podcast' }],
  ['https://sites.libsyn.com/12345/rss/', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss/', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss/category/Example+Category/', { key: 'libsyn:category' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feeds.libsyn.com/12345', 'https://feeds.libsyn.com/12345/rss'],
  ['http://feeds.libsyn.com/12345/rss', 'https://feeds.libsyn.com/12345/rss'],
  [
    'http://rss.libsyn.com/shows/12345/destinations/67890.xml',
    'https://rss.libsyn.com/shows/12345/destinations/67890.xml',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://feeds.libsyn.com/12345', 'feed', { showId: '12345' }],
  ['https://sites.libsyn.com/12345/example-episode', 'site', { showId: '12345' }],
  [
    'https://myshow.libsyn.com/',
    'podcast',
    { slug: 'myshow', domain: 'libsyn.com', scheme: 'https' },
  ],
  ['https://alice.libsyn.com', 'podcast', { slug: 'alice', domain: 'libsyn.com', scheme: 'https' }],
  [
    'https://alice.libsyn.com/website',
    'podcast',
    { slug: 'alice', domain: 'libsyn.com', scheme: 'https' },
  ],
  ['https://feeds.libsyn.com/113039/rss', 'feed', { showId: '113039' }],
  ['https://feeds.libsyn.com/113039', 'feed', { showId: '113039' }],
  [
    'http://alice.libsyn.com/website',
    'podcast',
    { slug: 'alice', domain: 'libsyn.com', scheme: 'http' },
  ],
  [
    'https://alice.libsyn.com/rss',
    'podcast',
    { slug: 'alice', domain: 'libsyn.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://feeds.libsyn.com/about',
  'https://sites.libsyn.com/about',
  'https://example.com/',
  'https://blog.example.libsyn.com',
  'https://libsyn.com',
  'https://www.libsyn.com',
  'https://example.com',
  'https://feeds.libsyn.com/something-non-numeric',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  ['https://play.libsyn.com/embed/episode/id/41557470/', 'episode', { id: '41557470' }],
  [
    'https://play.libsyn.com/embed/episode/id/41557470/time-start/00:12:30/',
    'episode',
    { id: '41557470', timeStart: '00:12:30' },
  ],
  [
    'https://html5-player.libsyn.com/embed/episode/id/41382385/theme/custom/direction/forward/custom-color/87A93A/autonext/no/thumbnail/yes/autoplay/no/preload/no/no_addthis/no/render-playlist/no',
    'episode',
    {
      host: 'html5-player.libsyn.com',
      id: '41382385',
      options: [
        'theme',
        'custom',
        'direction',
        'forward',
        'custom-color',
        '87A93A',
        'autonext',
        'no',
        'thumbnail',
        'yes',
        'autoplay',
        'no',
        'preload',
        'no',
        'no_addthis',
        'no',
        'render-playlist',
        'no',
      ],
      scheme: 'https',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://play.libsyn.com/embed/episode/id/41557470/theme/modern/time-start/00:12:30/',
    'episode',
    {
      host: 'play.libsyn.com',
      id: '41557470',
      before: ['theme', 'modern'],
      timeStart: '00:12:30',
      scheme: 'https',
    },
  ],
  [
    'https://play.libsyn.com/embed/episode/id/41612765/height/192/theme/modern/size/large/',
    'episode',
    {
      host: 'play.libsyn.com',
      id: '41612765',
      options: ['height', '192', 'theme', 'modern', 'size', 'large'],
      scheme: 'https',
    },
  ],
  ['https://play.libsyn.com/embed/episode/id/41557470', 'episode', { id: '41557470' }],
]

const refusedPlayerValues: Array<string> = [
  'https://play.libsyn.com/embed/episode/id/abc/',
  'https://play.libsyn.com/embed/show/id/12345/height/200/',
  'https://play.libsyn.com/player/episode/id/5508311/',
  'https://play.libsyn.com/about',
  'https://traffic.libsyn.com/show/episode.mp3',
  'https://libsyn.com.evil.test/embed/episode/id/5508311/height/90/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://play.libsyn.com/embed/episode/id/41557470/height/192/theme/modern/size/large/thumbnail/yes/custom-color/a1a29c/time-start/00:00:00/playlist-height/200/direction/backward/download/yes/font-color/FFFFFF',
    'https://play.libsyn.com/embed/episode/id/41557470/time-start/00:00:00/',
  ],
  [
    'https://play.libsyn.com/embed/episode/id/41557470/',
    'https://play.libsyn.com/embed/episode/id/41557470/',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://play.libsyn.com/embed/episode/id/41557470/theme/modern/time-start/00:12:30/',
    'https://play.libsyn.com/embed/episode/id/41557470/time-start/00:12:30/',
  ],
  [
    'https://html5-player.libsyn.com/embed/episode/id/5508311/height/90/width/700/theme/custom/',
    'https://play.libsyn.com/embed/episode/id/5508311/',
  ],
  [
    'https://play.libsyn.com/embed/episode/id/41557470',
    'https://play.libsyn.com/embed/episode/id/41557470/',
  ],
]

describe('libsyn', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(libsyn, [value, expected], false)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page on the sites host', () => {
      const value = 'https://sites.libsyn.com/12345'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path under a show on the feeds host', () => {
      const value = 'https://feeds.libsyn.com/12345/example'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the category path without a category', () => {
      const value = 'https://alice.libsyn.com/rss/category'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.alice.libsyn.com/rss'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://libsyn.com/rss'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.libsyn.com/rss'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of a show id that is not digits', () => {
      const value = 'https://feeds.libsyn.com/my-show/rss'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the feeds host without a show id', () => {
      const value = 'https://feeds.libsyn.com/rss'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a sites host feed of a show id that is not digits', () => {
      const value = 'https://sites.libsyn.com/my-show/rss'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file on the feeds host', () => {
      const value = 'https://feeds.libsyn.com/robots.txt'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the sites host without a show id', () => {
      const value = 'https://sites.libsyn.com/rss'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed path on the feeds host', () => {
      const value = 'https://feeds.libsyn.com/rss/category/example_category'

      expect(libsyn.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(libsyn, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show id', () => {
      const value = { showId: '12345' }
      const expected = 'https://feeds.libsyn.com/12345/rss'

      expect(libsyn.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a show id or a page', () => {
      const value = {}

      expect(libsyn.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should build the podcast feed on the host of a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'
      const expected = 'https://alice.libsyn.com/rss'
      const pageFeeds = libsyn.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should keep the scheme of an http podcast page', () => {
      const value = 'http://alice.libsyn.com/website'
      const expected = 'http://alice.libsyn.com/rss'
      const pageFeeds = libsyn.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the feed of a show id from a sites host page', () => {
      const value = 'https://sites.libsyn.com/12345/example-episode'
      const params = { showId: '12345' }
      const expected = 'https://feeds.libsyn.com/12345/rss'
      const pageFeeds = libsyn.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })

    it('should build the category feed on the host of a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'
      const params = { category: 'example_category' }
      const expected = 'https://alice.libsyn.com/rss/category/example_category'
      const pageFeeds = libsyn.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params })).toBe(expected)
    })

    it('should encode a space in a category', () => {
      const value = 'https://alice.libsyn.com/website'
      const params = { category: 'Example Category' }
      const expected = 'https://alice.libsyn.com/rss/category/Example%20Category'
      const pageFeeds = libsyn.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params })).toBe(expected)
    })

    it('should build the category feed of a show id on the sites host', () => {
      const value = {
        showId: '12345',
        category: 'example_category',
      }
      const expected = 'https://sites.libsyn.com/12345/rss/category/example_category'

      expect(libsyn.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should return undefined for the category feed without a show id or a page', () => {
      const value = { category: 'example_category' }

      expect(libsyn.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
    })

    it('should return undefined for the podcast feed of a show id that is not digits', () => {
      const value = { showId: 'my-show' }

      expect(libsyn.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the podcast feed on the feeds host without a show id', () => {
      const value = 'https://feeds.libsyn.com/12345'
      const pageFeeds = libsyn.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the feed of a show id with and without the feed path', () => {
      const value = { showId: '12345' }
      const expected: FeedSpellings = {
        uri: ['https://feeds.libsyn.com/12345/rss', 'https://feeds.libsyn.com/12345'],
        hint: { key: 'libsyn:podcast' },
      }

      expect(libsyn.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })

    it('should return the one podcast feed of a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'
      const expected: FeedEntry = {
        uri: 'https://alice.libsyn.com/rss',
        hint: { key: 'libsyn:podcast' },
      }
      const pageFeeds = libsyn.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(libsyn, [value, expected], false)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://feeds.libsyn.com/12345/rss'

      expect(getMainFeedUrl(value, [libsyn])).toBe(value)
    })

    it('should write a show feed without the feed path and with a trailing slash as its main URL', () => {
      const value = 'https://feeds.libsyn.com/12345/'
      const expected = 'https://feeds.libsyn.com/12345/rss'

      expect(getMainFeedUrl(value, [libsyn])).toBe(expected)
    })

    it('should keep a podcast feed on its own host, which names no show id', () => {
      const value = 'https://alice.libsyn.com/rss'

      expect(getMainFeedUrl(value, [libsyn])).toBe(value)
    })

    it('should keep a podcast feed on its own host over http', () => {
      const value = 'http://alice.libsyn.com/rss'

      expect(getMainFeedUrl(value, [libsyn])).toBe(value)
    })

    it('should keep a show feed on the sites host', () => {
      const value = 'https://sites.libsyn.com/12345/rss'

      expect(getMainFeedUrl(value, [libsyn])).toBe(value)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'

      expect(getMainFeedUrl(value, [libsyn])).toBeUndefined()
    })

    it('should return undefined for a feed of a show id that is not digits', () => {
      const value = 'https://feeds.libsyn.com/my-show'

      expect(getMainFeedUrl(value, [libsyn])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(libsyn.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(libsyn.pages.readUrl(value)).toBeUndefined()
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(libsyn.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(libsyn.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(libsyn.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(libsyn.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(libsyn.embeds, [value, expected], true)
      })
    })
  })
})
