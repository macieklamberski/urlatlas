import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { rtve } from './rtve.js'

const flvPlayerUrl =
  'http://www.rtve.es/swf/FLVPlayer.swf?nielsen=assetID::383526,title::Mediterraneo&file=http://www.rtve.es/resources/mp3/1/1/1232110176211.mp3&config=http://www.rtve.es/swf/data/rtve_config_audio_embed.xml'

const embedCases: Array<EmbedCase> = [
  ['https://www.rtve.es/drmn/embed/video/2474214/', 'video', { id: '2474214' }],
  ['https://www.rtve.es/drmn/embed/audio/1925451/', 'audio', { id: '1925451' }],
  [
    'https://secure-embed.rtve.es/drmn/embed/audio/1925451/',
    'audio',
    { scheme: 'https', host: 'secure-embed.rtve.es', id: '1925451' },
  ],
  [
    'https://www.rtve.es/v/2474214/',
    'video',
    { scheme: 'https', host: 'www.rtve.es', id: '2474214' },
  ],
  [
    'https://www.rtve.es/a/1925451/',
    'audio',
    { scheme: 'https', host: 'www.rtve.es', id: '1925451' },
  ],
  [
    'https://www.rtve.es/play/videos/la-aventura-del-saber/aventura-del-saber-javier-cueva-copyleft/2474214/',
    'video',
    {
      scheme: 'https',
      host: 'www.rtve.es',
      program: 'la-aventura-del-saber',
      slug: 'aventura-del-saber-javier-cueva-copyleft',
      id: '2474214',
    },
  ],
  [
    'https://www.rtve.es/alacarta/videos/mitos-y-leyendas/aquiles/1551723/',
    'video',
    {
      scheme: 'https',
      host: 'www.rtve.es',
      program: 'mitos-y-leyendas',
      slug: 'aquiles',
      id: '1551723',
    },
  ],
  [
    'http://www.rtve.es/swf/v2/RTVEPlayer.swf?assetID=309749_es_videos&location=embed',
    'video',
    { scheme: 'http', host: 'www.rtve.es', id: '309749', locale: 'es' },
  ],
  [
    'http://www.rtve.es/swf/v2/RTVEPlayer.swf?assetID=1025053_es_audios&location=embed',
    'audio',
    { scheme: 'http', host: 'www.rtve.es', id: '1025053', locale: 'es' },
  ],
  [
    'http://www.rtve.es/swf/v2/embed/913019_es_videos/RTVEPlayer.swf',
    'video',
    { scheme: 'http', host: 'www.rtve.es', id: '913019', locale: 'es' },
  ],
  [
    flvPlayerUrl,
    'audio',
    {
      scheme: 'http',
      host: 'www.rtve.es',
      id: '383526',
      title: 'Mediterraneo',
      config: 'http://www.rtve.es/swf/data/rtve_config_audio_embed.xml',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.rtve.es/drmn/embed/video/2474214', 'video', { id: '2474214' }],
  ['https://rtve.es/drmn/embed/video/2474214/', 'video', { id: '2474214' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.rtve.es/drmn/embed/photo/2474214',
  'https://www.rtve.es/drmn/embed/video/',
  'https://www.rtve.es/player/embed/video/2474214',
  'https://www.rtve.es/drmn/share/video/2474214',
  'https://www.rtve.es/DRMN/EMBED/VIDEO/2474214/',
  'http://www.rtve.es/swf/v2/RTVEPlayer.swf?assetID=309749_es_videos_hd',
  'http://www.rtve.es/swf/FLVPlayer.swf?nielsen=assetID::383526,title::Mediterraneo&config=http://www.rtve.es/swf/data/rtve_config_embed.xml',
  'https://evil.test/drmn/embed/video/2474214',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.irtve.es/drmn/embed/video/1429661/',
    'https://www.rtve.es/drmn/embed/video/1429661/',
  ],
  [
    'http://www.irtve.es/swf/v2/RTVEPlayer.swf?assetID=1429661_es_videos',
    'https://www.rtve.es/drmn/embed/video/1429661/',
  ],
  ['https://www.rtve.es/v/2474214/', 'https://www.rtve.es/drmn/embed/video/2474214/'],
  ['https://www.rtve.es/a/1925451/', 'https://www.rtve.es/drmn/embed/audio/1925451/'],
  [
    'https://secure-embed.rtve.es/drmn/embed/audio/1925451/?autoplay=true',
    'https://www.rtve.es/drmn/embed/audio/1925451/',
  ],
  [
    'http://www.rtve.es/swf/v2/RTVEPlayer.swf?assetID=309749_es_videos&location=embed',
    'https://www.rtve.es/drmn/embed/video/309749/',
  ],
  [
    'http://www.rtve.es/swf/v2/embed/913019_es_videos/RTVEPlayer.swf?assetID=824677_es_videos',
    'https://www.rtve.es/drmn/embed/video/824677/',
  ],
  [
    'http://www.rtve.es/swf/v2/RTVEPlayer.swf?assetID=../evil_es_videos',
    'https://www.rtve.es/drmn/embed/video/..%2Fevil/',
  ],
  [flvPlayerUrl, 'https://www.rtve.es/drmn/embed/audio/383526/'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://secure-embed.rtve.es/drmn/embed/video/5544716',
    'https://www.rtve.es/drmn/embed/video/5544716/',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.rtve.es/drmn/embed/video/2474214/', 'https://www.rtve.es/v/2474214/'],
  ['https://secure-embed.rtve.es/drmn/embed/audio/1925451/', 'https://www.rtve.es/a/1925451/'],
]

describe('rtve', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(rtve, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(rtve.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(rtve, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(rtve.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(rtve, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(rtve, [value, expected], true)
    })
  })
})
