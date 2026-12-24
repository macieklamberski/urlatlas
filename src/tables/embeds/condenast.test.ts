import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { condenast } from './condenast.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://player.cnevids.com/iframe/video/5ce439aa34e7941264b4701c',
    'video',
    { id: '5ce439aa34e7941264b4701c' },
  ],
  [
    'https://player.cnevids.com/iframe/video/5CE439AA34E7941264B4701C',
    'video',
    { id: '5CE439AA34E7941264B4701C' },
  ],
  [
    'https://player-backend.cnevids.com/iframe/video/5ce439aa34e7941264b4701c',
    'video',
    { scheme: 'https', host: 'player-backend.cnevids.com', id: '5ce439aa34e7941264b4701c' },
  ],
  [
    'https://player-backend.cnevids.com/script/video/5be1fd3d8c1abc6e6400000f.js?iu=/3379/newyorker.dart/share',
    'video',
    { scheme: 'https', host: 'player-backend.cnevids.com', id: '5be1fd3d8c1abc6e6400000f' },
  ],
  [
    'https://player.cnevids.com/embedjs/5345874069702d66a4000000/video/55cb6a6c61646d6a30000011.js',
    'video',
    {
      scheme: 'https',
      host: 'player.cnevids.com',
      player: '5345874069702d66a4000000',
      id: '55cb6a6c61646d6a30000011',
    },
  ],
  [
    'http://player.cnevids.com/embed/54627cfc61646d2fc1030000/52f2ad0169702d21a5080000',
    'video',
    {
      scheme: 'http',
      host: 'player.cnevids.com',
      id: '54627cfc61646d2fc1030000',
      player: '52f2ad0169702d21a5080000',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://player.cnevids.com/IFRAME/VIDEO/5ce439aa34e7941264b4701c',
    'video',
    { id: '5ce439aa34e7941264b4701c' },
  ],
  [
    'https://player.cnevids.com/iframe/video/5ce439aa34e7941264b4701c/',
    'video',
    { id: '5ce439aa34e7941264b4701c' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://player.cnevids.com/x/iframe/video/5ce439aa34e7941264b4701c',
  'https://player.cnevids.com/iframe/video/5ce439aa34e7941264b4701c/extra',
  'https://player.cnevids.com/x/embed/54627cfc61646d2fc1030000/52f2ad0169702d21a5080000',
  'https://player.cnevids.com/embed/54627cfc61646d2fc1030000/52f2ad0169702d21a5080000/extra',
  'https://player.cnevids.com/iframe/playlist/5ce439aa34e7941264b4701c',
  'https://player-frontend.cnevids.com/player/main-b8528c70fedb0a451c7d.js',
  'https://evil.test/embed/5432be7861646d01ff010000/52f2ad0169702d21a5080000',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player-backend.cnevids.com/script/video/5be1fd3d8c1abc6e6400000f.js?iu=/3379/newyorker.dart/share',
    'https://player.cnevids.com/iframe/video/5be1fd3d8c1abc6e6400000f',
  ],
  [
    'https://player.cnevids.com/embedjs/5345874069702d66a4000000/video/55cb6a6c61646d6a30000011.js',
    'https://player.cnevids.com/iframe/video/55cb6a6c61646d6a30000011',
  ],
  [
    'http://player.cnevids.com/embed/54627cfc61646d2fc1030000/52f2ad0169702d21a5080000',
    'https://player.cnevids.com/iframe/video/54627cfc61646d2fc1030000',
  ],
  [
    'https://player.cnevids.com/iframe/video/5ce439aa34e7941264b4701c?utm_source=feed',
    'https://player.cnevids.com/iframe/video/5ce439aa34e7941264b4701c',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.cnevids.com/IFRAME/VIDEO/5ce439aa34e7941264b4701c',
    'https://player.cnevids.com/iframe/video/5ce439aa34e7941264b4701c',
  ],
]

describe('condenast', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(condenast, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(condenast.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(condenast, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(condenast, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(condenast, [value, expected], true)
    })
  })
})
