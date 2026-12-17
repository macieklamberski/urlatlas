import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { ivoox } from './ivoox.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['http://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://feeds.ivoox.com/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/en/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/_fg_f1874278_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://de.ivoox.com/es/puedario-eleazar_fg_f1916740_filtro_1.xml', { key: 'ivoox:podcast' }],
  [
    'https://br.ivoox.com/es/espodcast-pakugamers-com_fg_f133686_filtro_1.xml',
    { key: 'ivoox:podcast' },
  ],
  ['https://mx.ivoox.com/puedario-eleazar_fg_f1916740_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://de.ivoox.com/_fg_f1916740_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['https://www.ivoox.com/en/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['http://www.ivoox.com/en/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['https://de.ivoox.com/feed_fl_287_1.xml', { key: 'ivoox:group' }],
  ['https://de.ivoox.com/es/feed_fl_287_1.xml', { key: 'ivoox:group' }],
  ['https://www.ivoox.com/itunes-feed_fp_12345-_24062013_1.xml', { key: 'ivoox:playlist' }],
  ['https://www.ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml', { key: 'ivoox:playlist' }],
  ['https://de.ivoox.com/itunes-feed_fp_2156902-_24062013_1.xml', { key: 'ivoox:playlist' }],
  ['https://de.ivoox.com/en/itunes-feed_fp_2156902-_24062013_1.xml', { key: 'ivoox:playlist' }],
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

const feedForeignHostValues: Array<string> = [
  'https://abc.ivoox.com/es/example_fg_f12345_filtro_1.xml',
  'https://go.ivoox.com/es/example_fg_f12345_filtro_1.xml',
  'https://de.ivoox.com.example.com/es/example_fg_f12345_filtro_1.xml',
  'https://de.example.com/es/example_fg_f12345_filtro_1.xml',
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
    'http://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  [
    'https://www.ivoox.com/_fg_f1874278_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f1874278_filtro_1.xml',
  ],
  [
    'https://de.ivoox.com/es/puedario-eleazar_fg_f1916740_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f1916740_filtro_1.xml',
  ],
  [
    'http://de.ivoox.com/_fg_f1916740_filtro_1.xml',
    'http://feeds.ivoox.com/feed_fg_f1916740_filtro_1.xml',
  ],
  ['https://www.ivoox.com/en/feed_fl_12345_1.xml', 'https://www.ivoox.com/feed_fl_12345_1.xml'],
  ['https://de.ivoox.com/es/feed_fl_287_1.xml', 'https://www.ivoox.com/feed_fl_287_1.xml'],
  ['http://www.ivoox.com/en/feed_fl_12345_1.xml', 'http://www.ivoox.com/feed_fl_12345_1.xml'],
  [
    'https://www.ivoox.com/es/itunes-feed_fp_12345-_24062013_1.xml',
    'https://www.ivoox.com/itunes-feed_fp_12345-_24062013_1.xml',
  ],
  [
    'https://de.ivoox.com/en/itunes-feed_fp_2156902-_24062013_1.xml',
    'https://www.ivoox.com/itunes-feed_fp_2156902-_24062013_1.xml',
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
  [
    'https://mx.ivoox.com/podcast-puedario-eleazar_sq_f1916740_1.html',
    'podcast',
    {
      scheme: 'https',
      host: 'mx.ivoox.com',
      slug: 'podcast-puedario-eleazar',
      podcastId: '1916740',
      page: '1',
    },
  ],
  [
    'https://de.ivoox.com/es/podcast-puedario-eleazar_sq_f1916740_1.html',
    'podcast',
    {
      scheme: 'https',
      host: 'de.ivoox.com',
      locale: 'es',
      slug: 'podcast-puedario-eleazar',
      podcastId: '1916740',
      page: '1',
    },
  ],
  [
    'https://mx.ivoox.com/episodio-1-perfeccion-audios-mp3_rf_62376627_1.html',
    'episode',
    {
      scheme: 'https',
      host: 'mx.ivoox.com',
      slug: 'episodio-1-perfeccion-audios-mp3',
      episodeId: '62376627',
      page: '1',
    },
  ],
  [
    'https://de.ivoox.com/es/episodio-1-perfeccion-audios-mp3_rf_62376627_1.html',
    'episode',
    {
      scheme: 'https',
      host: 'de.ivoox.com',
      locale: 'es',
      slug: 'episodio-1-perfeccion-audios-mp3',
      episodeId: '62376627',
      page: '1',
    },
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
  'https://go.ivoox.com/podcast-puedario-eleazar_sq_f1916740_1.html',
  'https://abc.ivoox.com/episodio-1-perfeccion-audios-mp3_rf_62376627_1.html',
  'https://de.ivoox.com.example.com/podcast-puedario-eleazar_sq_f1916740_1.html',
  'not-a-url',
]

describe('ivoox', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ivoox, [value, expected], false)
    })

    it.each(feedUnknownLocaleValues)('should return undefined for unknown locale %s', (value) => {
      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it.each(feedForeignHostValues)(
      'should return undefined for a host of no country %s',
      (value) => {
        expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
      },
    )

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
    it('should list the slugless spellings of a podcast known by its id', () => {
      const value = ivoox.feeds.getFeedSpellings('podcast', { values: { podcastId: '12345' } })
      const expected: FeedSpellings = {
        uri: [
          'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
          'https://www.ivoox.com/_fg_f12345_filtro_1.xml',
        ],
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
          'https://www.ivoox.com/_fg_f12345_filtro_1.xml',
        ],
        hint: { key: 'ivoox:podcast' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(ivoox.pages, [value, key, params], false)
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
        expectSchemeRead(ivoox.pages, [value, key, params], true)
      })
    })
  })
})
