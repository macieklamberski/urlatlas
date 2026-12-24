import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { podcloud } from './podcloud.js'

const embedCases: Array<EmbedCase> = [
  ['https://podcloud.fr/podcast/oxymut/player', 'podcast', { show: 'oxymut' }],
  ['https://podcloud.fr/podcast/oxymut', 'podcast', { show: 'oxymut' }],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player',
    'episode',
    { show: 'oxymut', episode: 'oxymut-appel-au-casting' },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting',
    'episode',
    { show: 'oxymut', episode: 'oxymut-appel-au-casting' },
  ],
  [
    'https://podcloud.fr/podcast/xv-bras-xv-jambes/episode/episode%2F23/player',
    'episode',
    { show: 'xv-bras-xv-jambes', episode: 'episode/23' },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/player/guid:6404f24035f425550919c39b',
    'episode',
    { show: 'oxymut', guid: '6404f24035f425550919c39b' },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/player/fixed-size;guid:6404f24035f425550919c39b',
    'episode',
    { show: 'oxymut', option: 'fixed-size', guid: '6404f24035f425550919c39b' },
  ],
  [
    'https://podcloud.fr/podcast/danslajungledunumerique/episode/plaider-pour-un-numerique-plus-responsable-dans-les-organisations-publiques-ou-privees/player/guid:61ebca9c439904127e67a5d1',
    'episode',
    {
      show: 'danslajungledunumerique',
      episode:
        'plaider-pour-un-numerique-plus-responsable-dans-les-organisations-publiques-ou-privees',
      guid: '61ebca9c439904127e67a5d1',
    },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/player/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    'playlist',
    { show: 'oxymut', playlist: '5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788' },
  ],
  [
    'https://podcloud.fr/podcast/backseat/player/list:opened',
    'podcast',
    { show: 'backseat', options: ['list:opened'] },
  ],
  [
    'https://podcloud.fr/podcast/danslajungledunumerique/episode/plaider-pour-un-numerique-plus-responsable-dans-les-organisations-publiques-ou-privees/player/fixed-size',
    'episode',
    {
      show: 'danslajungledunumerique',
      episode:
        'plaider-pour-un-numerique-plus-responsable-dans-les-organisations-publiques-ou-privees',
      options: ['fixed-size'],
    },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/player/list:opened/guid:6404f24035f425550919c39b',
    'episode',
    { show: 'oxymut', options: ['list:opened'], guid: '6404f24035f425550919c39b' },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/list:opened/guid:6404f24035f425550919c39b',
    'episode',
    {
      show: 'oxymut',
      episode: 'oxymut-appel-au-casting',
      options: ['list:opened'],
      guid: '6404f24035f425550919c39b',
    },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/fixed-size;guid:6404f24035f425550919c39b',
    'episode',
    {
      show: 'oxymut',
      episode: 'oxymut-appel-au-casting',
      option: 'fixed-size',
      guid: '6404f24035f425550919c39b',
    },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/player/fixed-size/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    'playlist',
    {
      show: 'oxymut',
      options: ['fixed-size'],
      playlist: '5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    'playlist',
    {
      show: 'oxymut',
      episode: 'oxymut-appel-au-casting',
      playlist: '5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/fixed-size/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    'playlist',
    {
      show: 'oxymut',
      episode: 'oxymut-appel-au-casting',
      options: ['fixed-size'],
      playlist: '5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    },
  ],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/fixed-size;playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    'playlist',
    {
      show: 'oxymut',
      episode: 'oxymut-appel-au-casting',
      option: 'fixed-size',
      playlist: '5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.podcloud.fr/podcast/oxymut/player', 'podcast', { show: 'oxymut' }],
  ['https://podcloud.fr/podcast/oxymut/player/', 'podcast', { show: 'oxymut' }],
]

// An item beside a playlist names two things to play, and the show's player drops a playlist behind
// a `;`.
const refusedEmbedValues: Array<string> = [
  'https://podcloud.fr/podcast/oxymut/player/guid:6404f24035f425550919c39b/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
  'https://podcloud.fr/podcast/oxymut/player/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788/guid:6404f24035f425550919c39b',
  'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/guid:6404f24035f425550919c39b/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
  'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788/guid:6404f24035f425550919c39b',
  'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/guid:6404f24035f425550919c39b;playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
  'https://podcloud.fr/podcast/oxymut/player/fixed-size;playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
  'https://podcloud.fr/podcast/oxymut/zzzword/oxymut-appel-au-casting/player',
  'https://podcloud.fr/zzzword/oxymut/player',
  'https://oec.podcloud.fr/podcast/oxymut/player',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://podcloud.fr/podcast/oxymut/player?utm_source=newsletter',
    'https://podcloud.fr/podcast/oxymut/player',
  ],
  [
    'http://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting',
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player',
  ],
  [
    'https://podcloud.fr/podcast/oxymut/player/fixed-size;guid:6404f24035f425550919c39b',
    'https://podcloud.fr/podcast/oxymut/player/guid:6404f24035f425550919c39b',
  ],
  [
    'https://podcloud.fr/podcast/danslajungledunumerique/episode/deux-parcours-deux-territoires-une-meme-vision-de-la-gouvernance-de-linformation/player/guid:61ebca9c439904127e67a5d1',
    'https://podcloud.fr/podcast/danslajungledunumerique/player/guid:61ebca9c439904127e67a5d1',
  ],
  [
    'https://podcloud.fr/podcast/backseat/player/list:opened',
    'https://podcloud.fr/podcast/backseat/player',
  ],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player/fixed-size;playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
    'https://podcloud.fr/podcast/oxymut/player/playlist:5e1f0c2a8b3d4e0011223344-5e1f0c2a8b3d4e0055667788',
  ],
  [
    'https://podcloud.fr/podcast/oxymut/player/fixed-size/list:opened/guid:6404f24035f425550919c39b',
    'https://podcloud.fr/podcast/oxymut/player/guid:6404f24035f425550919c39b',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.podcloud.fr/podcast/oxymut/player', 'https://podcloud.fr/podcast/oxymut/player'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://podcloud.fr/podcast/oxymut/player', 'https://podcloud.fr/podcast/oxymut'],
  [
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player',
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting',
  ],
]

describe('podcloud', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(podcloud, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(podcloud.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(podcloud, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(podcloud.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(podcloud, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podcloud, [value, expected], true)
    })
  })
})
