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
import { ivoox } from './ivoox.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['http://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://feeds.ivoox.com/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/en/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['https://www.ivoox.com/en/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['http://www.ivoox.com/en/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['https://www.ivoox.com/itunes-feed_fp_12345-_24062013_1.xml', { key: 'ivoox:playlist' }],
  ['https://www.ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml', { key: 'ivoox:playlist' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://ivoox.com/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://ivoox.com/en/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['https://ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml', { key: 'ivoox:playlist' }],
]

const feedUnknownLocaleValues: Array<string> = [
  'https://www.ivoox.com/xx/feed_fl_12345_1.xml',
  'https://www.ivoox.com/xx/example_fg_f12345_filtro_1.xml',
  'https://www.ivoox.com/xx/itunes-feed_fp_12345-_24062013_1.xml',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://feeds.ivoox.com/example_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  [
    'https://www.ivoox.com/example_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  [
    'https://www.ivoox.com/es/podcast-historia_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  [
    'http://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  ['https://www.ivoox.com/en/feed_fl_12345_1.xml', 'https://www.ivoox.com/feed_fl_12345_1.xml'],
  ['http://www.ivoox.com/en/feed_fl_12345_1.xml', 'https://www.ivoox.com/feed_fl_12345_1.xml'],
  [
    'https://www.ivoox.com/es/itunes-feed_fp_12345-_24062013_1.xml',
    'https://www.ivoox.com/itunes-feed_fp_12345-_24062013_1.xml',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://ivoox.com/example_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  ['https://ivoox.com/en/feed_fl_12345_1.xml', 'https://www.ivoox.com/feed_fl_12345_1.xml'],
  [
    'https://ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml',
    'https://www.ivoox.com/itunes-feed_fp_12345-_24062013_1.xml',
  ],
]

const feedMainValues: Array<string> = [
  'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  'https://www.ivoox.com/feed_fl_12345_1.xml',
  'https://www.ivoox.com/itunes-feed_fp_12345-_24062013_1.xml',
]

const pageCases: Array<PageCase> = [
  [
    'https://www.ivoox.com/podcast-name_sq_f1234_1.html',
    'podcast',
    { slug: 'podcast-name', podcastId: '1234', page: '1' },
  ],
  [
    'https://www.ivoox.com/episode-name_rf_123_1.html',
    'episode',
    { slug: 'episode-name', episodeId: '123', page: '1' },
  ],
  [
    'https://www.ivoox.com/podcast-example-show_sq_f1234_1.html',
    'podcast',
    { slug: 'podcast-example-show', podcastId: '1234', page: '1' },
  ],
  [
    'https://www.ivoox.com/en/podcast-example-show_sq_f1234_1.html',
    'podcast',
    { locale: 'en', slug: 'podcast-example-show', podcastId: '1234', page: '1' },
  ],
  [
    'https://www.ivoox.com/example-episode-audios-mp3_rf_5678_1.html',
    'episode',
    { slug: 'example-episode-audios-mp3', episodeId: '5678', page: '1' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://ivoox.com/podcast-example-show_sq_f1234_1.html',
    'podcast',
    { slug: 'podcast-example-show', podcastId: '1234', page: '1' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.ivoox.com/',
  'https://example.com/',
  'https://example.com/podcast-name_sq_f1234_1.html',
  'https://example.com/podcast-example-show_sq_f1234_1.html',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://www.ivoox.com/player_ej_80807760_6_1.html',
    'episode',
    { episodeId: '80807760', page: '1' },
  ],
  [
    'https://www.ivoox.com/player_ej_178634916_1.html',
    'episode',
    { host: 'www.ivoox.com', episodeId: '178634916', page: '1', scheme: 'https' },
  ],
  [
    'https://www.ivoox.com/player_ek_178634916_4_1.html',
    'episode',
    { host: 'www.ivoox.com', episodeId: '178634916', skin: '4', page: '1', scheme: 'https' },
  ],
  [
    'https://www.ivoox.com/player_ek_178634916_1.html',
    'episode',
    { host: 'www.ivoox.com', episodeId: '178634916', page: '1', scheme: 'https' },
  ],
  [
    'https://ar.ivoox.com/es/player_ej_45987110_2_1.html',
    'episode',
    {
      host: 'ar.ivoox.com',
      language: 'es',
      episodeId: '45987110',
      skin: '2',
      page: '1',
      scheme: 'https',
    },
  ],
  [
    'https://ar.ivoox.com/es/player_ek_178634916_1.html',
    'episode',
    { host: 'ar.ivoox.com', language: 'es', episodeId: '178634916', page: '1', scheme: 'https' },
  ],
  [
    'http://www.ivoox.com/playerivoox_ee_8292430_1.html',
    'episode',
    { host: 'www.ivoox.com', episodeId: '8292430', page: '1', scheme: 'http' },
  ],
  [
    'http://www.ivoox.com/playerivoox_ep_1617339_1.html',
    'episode',
    { host: 'www.ivoox.com', episodeId: '1617339', page: '1', scheme: 'http' },
  ],
  [
    'http://www.ivoox.com/playerivoox_em_23415_1.html',
    'episode',
    { host: 'www.ivoox.com', episodeId: '23415', page: '1', scheme: 'http' },
  ],
  [
    'http://www.ivoox.com/playeriVoox_em_7041_1.html',
    'episode',
    { host: 'www.ivoox.com', episodeId: '7041', page: '1', scheme: 'http' },
  ],
  [
    'https://www.ivoox.com/player_es_podcast_1267769_zp_1.html',
    'podcast',
    { podcastId: '1267769', page: '1' },
  ],
  [
    'https://www.ivoox.com/player_es_podcast_1267769_1.html',
    'podcast',
    { host: 'www.ivoox.com', podcastId: '1267769', page: '1', scheme: 'https' },
  ],
  [
    'https://www.ivoox.com/player_es_podcast_1267769_9_3.html',
    'podcast',
    { host: 'www.ivoox.com', podcastId: '1267769', skin: '9', page: '3', scheme: 'https' },
  ],
  [
    'https://ar.ivoox.com/es/player_es_podcast_1267769_1.html',
    'podcast',
    { host: 'ar.ivoox.com', language: 'es', podcastId: '1267769', page: '1', scheme: 'https' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.ivoox.com/player_ej_x80807760_6_1.html',
  'https://www.ivoox.com/player_ej_80807760_6_1.html/extra',
  'http://www.ivoox.com/playerivoox_ez_1617339_1.html',
  'https://www.ivoox.com/player_es_podcast_x1267769_1.html',
  'https://www.ivoox.com/mi-podcast-player_ej_123456_1_1.html',
  'https://www.ivoox.com/podcast-something_sq_f1_1.html',
  'https://ivoox.com.evil.test/player_ej_80807760_6_1.html',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.ivoox.com/player_ej_80807760_6_1.html',
    'https://www.ivoox.com/player_ej_80807760_6_1.html',
  ],
  [
    'https://www.ivoox.com/player_ek_178634916_4_1.html',
    'https://www.ivoox.com/player_ej_178634916_6_1.html',
  ],
  [
    'https://www.ivoox.com/player_ej_178634916_1.html',
    'https://www.ivoox.com/player_ej_178634916_6_1.html',
  ],
  [
    'https://ar.ivoox.com/es/player_ej_47243561_4_1.html?c1=ff6600',
    'https://www.ivoox.com/player_ej_47243561_6_1.html',
  ],
  [
    'http://www.ivoox.com/playerivoox_ee_8292430_1.html',
    'https://www.ivoox.com/player_ej_8292430_6_1.html',
  ],
  [
    'http://www.ivoox.com/playeriVoox_em_7041_1.html',
    'https://www.ivoox.com/player_ej_7041_6_1.html',
  ],
  [
    'https://www.ivoox.com/player_es_podcast_1267769_1.html',
    'https://www.ivoox.com/player_es_podcast_1267769_zp_1.html',
  ],
  [
    'https://www.ivoox.com/player_es_podcast_1267769_9_3.html',
    'https://www.ivoox.com/player_es_podcast_1267769_zp_3.html',
  ],
  [
    'https://www.ivoox.com/player_es_podcast_69122_zp_1.html?c1=98774e',
    'https://www.ivoox.com/player_es_podcast_69122_zp_1.html',
  ],
]

describe('ivoox', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ivoox, [value, expected], false)
    })

    it.each(feedUnknownLocaleValues)('should return undefined for unknown locale %s', (value) => {
      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed on the feed host', () => {
      const value = 'https://feeds.ivoox.com/en/feed_fl_12345_1.xml'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast feed under another filter', () => {
      const value = 'https://feeds.ivoox.com/feed_fg_f12345_filtro_2.xml'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.ivoox.com/podcast-example_sq_f12345_1.html'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/feed_fg_f12345_filtro_1.xml'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(ivoox, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(ivoox, [value, expected], false)
    })

    it.each(feedMainValues)('should keep the main URL %s', (value) => {
      expectMainFeedUrl(ivoox, [value, value], false)
    })

    it('should return undefined for a podcast feed under a code that names no locale', () => {
      const value = 'https://www.ivoox.com/xx/example_fg_f12345_filtro_1.xml'

      expect(getMainFeedUrl(value, [ivoox])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(ivoox, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed on the feed host', () => {
      const value = ivoox.feeds.getFeedUrl('podcast', { values: { podcastId: '12345' } })
      const expected = 'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml'

      expect(value).toBe(expected)
    })

    it('should build the group feed without a locale', () => {
      const value = ivoox.feeds.getFeedUrl('group', {
        values: {
          groupId: '12345',
          page: '1',
        },
      })
      const expected = 'https://www.ivoox.com/feed_fl_12345_1.xml'

      expect(value).toBe(expected)
    })

    it('should build the playlist feed without the locale given', () => {
      const value = ivoox.feeds.getFeedUrl('playlist', {
        values: {
          locale: 'es',
          playlistId: '12345',
          date: '24062013',
          page: '1',
        },
      })
      const expected = 'https://www.ivoox.com/itunes-feed_fp_12345-_24062013_1.xml'

      expect(value).toBe(expected)
    })

    it('should return undefined for a group feed without a page', () => {
      const value = ivoox.feeds.getFeedUrl('group', { values: { groupId: '12345' } })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a podcast feed without an id', () => {
      const value = ivoox.feeds.getFeedUrl('podcast')

      expect(value).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should list only the feed host spelling of a podcast known by its id', () => {
      const value = ivoox.feeds.getFeedSpellings('podcast', { values: { podcastId: '12345' } })
      const expected: FeedEntry = {
        uri: 'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
        hint: { key: 'ivoox:podcast' },
      }

      expect(value).toEqual(expected)
    })

    it('should list the slug spellings of a podcast known by its slug and locale', () => {
      const value = ivoox.feeds.getFeedSpellings('podcast', {
        values: {
          podcastId: '12345',
          slug: 'example',
          locale: 'en',
        },
      })
      const expected: FeedSpellings = {
        uri: [
          'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
          'https://feeds.ivoox.com/example_fg_f12345_filtro_1.xml',
          'https://www.ivoox.com/example_fg_f12345_filtro_1.xml',
          'https://www.ivoox.com/en/example_fg_f12345_filtro_1.xml',
        ],
        hint: { key: 'ivoox:podcast' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ivoox.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(ivoox.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.ivoox.com/example-show_SQ_F1234567_1.html'
      const page = ivoox.pages.readUrl(value)

      expect(page?.key).toBe('podcast')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(ivoox.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(ivoox.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(ivoox.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ivoox.embeds, [value, expected], false)
    })
  })
})
