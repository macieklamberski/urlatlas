import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { libsyn } from './libsyn.js'

const embedCases: Array<EmbedCase> = [
  ['https://play.libsyn.com/embed/episode/id/41557470/', 'episode', { id: '41557470' }],
  [
    'https://html5-player.libsyn.com/embed/episode/id/41382385/',
    'episode',
    { host: 'html5-player.libsyn.com', id: '41382385', scheme: 'https' },
  ],
  [
    'https://html5-player.libsyn.com/embed/destination/id/380992/',
    'destination',
    { host: 'html5-player.libsyn.com', id: '380992', scheme: 'https' },
  ],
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
  ['https://play.libsyn.com/embed/destination/id/380992/', 'destination', { id: '380992' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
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
  [
    'https://play.libsyn.com/embed/destination/id/380992/height/200/theme/custom/',
    'destination',
    {
      host: 'play.libsyn.com',
      id: '380992',
      options: ['height', '200', 'theme', 'custom'],
      scheme: 'https',
    },
  ],
  [
    'https://html5-player.libsyn.com/embed/episode/id/44046742/height/100/width//thumbnail/no',
    'episode',
    {
      host: 'html5-player.libsyn.com',
      id: '44046742',
      options: ['height', '100', 'width', 'thumbnail', 'no'],
      scheme: 'https',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://play.libsyn.com/embed/episode/id/abc/',
  'https://play.libsyn.com/embed/show/id/12345/height/200/',
  'https://play.libsyn.com/player/episode/id/5508311/',
  'https://play.libsyn.com/about',
  'https://traffic.libsyn.com/show/episode.mp3',
  'https://libsyn.com.evil.test/embed/episode/id/5508311/height/90/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://play.libsyn.com/embed/episode/id/41557470/height/192/theme/modern/size/large/thumbnail/yes/custom-color/a1a29c/time-start/00:00:00/playlist-height/200/direction/backward/download/yes/font-color/FFFFFF',
    'https://play.libsyn.com/embed/episode/id/41557470/time-start/00:00:00/',
  ],
  [
    'https://play.libsyn.com/embed/episode/id/41557470/',
    'https://play.libsyn.com/embed/episode/id/41557470/',
  ],
  [
    'https://play.libsyn.com/embed/destination/id/380992/?utm_source=feed',
    'https://play.libsyn.com/embed/destination/id/380992/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://play.libsyn.com/embed/destination/id/12345/height/200/',
    'https://play.libsyn.com/embed/destination/id/12345/',
  ],
  [
    'https://html5-player.libsyn.com/embed/episode/id/33017422/height/100/theme/legacy/thumbnail/yes/menu//direction/forward/tdest_id/120098/',
    'https://play.libsyn.com/embed/episode/id/33017422/',
  ],
  [
    'https://play.libsyn.com/embed/episode/id/41557470/time-start//height/90/',
    'https://play.libsyn.com/embed/episode/id/41557470/',
  ],
]

describe('libsyn', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(libsyn, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(libsyn.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(libsyn, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(libsyn, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(libsyn, [value, expected], true)
    })
  })
})
