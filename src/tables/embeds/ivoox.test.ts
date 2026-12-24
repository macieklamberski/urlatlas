import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { ivoox } from './ivoox.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://www.ivoox.com/vanessa-kaisser-diciembre-20-2023-audios-mp3_rf_121431715_1.html',
    'episode',
    {
      scheme: 'https',
      host: 'www.ivoox.com',
      slug: 'vanessa-kaisser-diciembre-20-2023-audios-mp3',
      episodeId: '121431715',
      page: '1',
    },
  ],
  [
    'https://ar.ivoox.com/es/vanessa-kaisser-diciembre-20-2023-audios-mp3_rf_121431715_1.html',
    'episode',
    {
      scheme: 'https',
      host: 'ar.ivoox.com',
      language: 'es',
      slug: 'vanessa-kaisser-diciembre-20-2023-audios-mp3',
      episodeId: '121431715',
      page: '1',
    },
  ],
  [
    'https://www.ivoox.com/podcast-sector-gaming_sq_f1921985_1.html',
    'podcast',
    {
      scheme: 'https',
      host: 'www.ivoox.com',
      slug: 'podcast-sector-gaming',
      podcastId: '921985',
      page: '1',
    },
  ],
  [
    'https://ar.ivoox.com/es/podcast-sector-gaming_sq_f1921985_1.html',
    'podcast',
    {
      scheme: 'https',
      host: 'ar.ivoox.com',
      language: 'es',
      slug: 'podcast-sector-gaming',
      podcastId: '921985',
      page: '1',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.ivoox.com/player_ej_x80807760_6_1.html',
  'https://www.ivoox.com/player_ej_80807760_6_1.html/extra',
  'http://www.ivoox.com/playerivoox_ez_1617339_1.html',
  'https://www.ivoox.com/player_es_podcast_x1267769_1.html',
  'https://www.ivoox.com/mi-podcast-player_ej_123456_1_1.html',
  'https://www.ivoox.com/podcast-something_sq_f1_1.html',
  'https://ivoox.com.evil.test/player_ej_80807760_6_1.html',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://www.ivoox.com/vanessa-kaisser-diciembre-20-2023-audios-mp3_rf_121431715_1.html',
    'https://www.ivoox.com/player_ej_121431715_6_1.html',
  ],
  [
    'https://www.ivoox.com/podcast-sector-gaming_sq_f1921985_1.html',
    'https://www.ivoox.com/player_es_podcast_921985_zp_1.html',
  ],
  [
    'https://www.ivoox.com/podcast-sector-gaming_sq_f1921985_2.html',
    'https://www.ivoox.com/player_es_podcast_921985_zp_2.html',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.ivoox.com/vanessa-kaisser-diciembre-20-2023-audios-mp3_rf_121431715_1.html',
    'https://www.ivoox.com/vanessa-kaisser-diciembre-20-2023-audios-mp3_rf_121431715_1.html',
  ],
  [
    'https://ar.ivoox.com/es/podcast-sector-gaming_sq_f1921985_1.html',
    'https://www.ivoox.com/podcast-sector-gaming_sq_f1921985_1.html',
  ],
]

const embedPageReadCases: Array<[string, Record<string, string>]> = [
  ['https://ar.ivoox.com/es/vanessa-kaisser_rf_121431715_1.html', { episodeId: '121431715' }],
  ['https://ar.ivoox.com/es/podcast-sector-gaming_sq_f1921985_1.html', { podcastId: '921985' }],
]

describe('ivoox', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(ivoox, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(ivoox.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ivoox, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(ivoox.getPageUrl(value)).toBe(expected)
  })

  it.each(embedPageReadCases)('should read the page %s', (value, expected) => {
    const read = ivoox.readPageUrl(value)

    expect(read?.values).toMatchObject(expected)
  })
})
