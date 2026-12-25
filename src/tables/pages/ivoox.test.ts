import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { ivoox } from './ivoox.js'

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
]

describe('ivoox', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(ivoox, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(ivoox.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.ivoox.com/example-show_SQ_F1234567_1.html'
    const page = ivoox.readUrl(value)

    expect(page?.key).toBe('podcast')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(ivoox, [value, key, params], true)
    })
  })
})
