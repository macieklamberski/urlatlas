import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { podcloud } from './podcloud.js'

const playerCases: Array<PlayerCase> = [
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
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.podcloud.fr/podcast/oxymut/player', 'podcast', { show: 'oxymut' }],
  ['https://podcloud.fr/podcast/oxymut/player/', 'podcast', { show: 'oxymut' }],
]

// A player with options can name another item, so it stays unread.
const refusedPlayerValues: Array<string> = [
  'https://podcloud.fr/podcast/oxymut/player/guid:6404f24035f425550919c39b',
  'https://podcloud.fr/podcast/oxymut/player/fixed-size',
  'https://podcloud.fr/podcast/oxymut/zzzword/oxymut-appel-au-casting/player',
  'https://podcloud.fr/zzzword/oxymut/player',
  'https://oec.podcloud.fr/podcast/oxymut/player',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://podcloud.fr/podcast/oxymut/player?utm_source=newsletter',
    'https://podcloud.fr/podcast/oxymut/player',
  ],
  [
    'http://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting',
    'https://podcloud.fr/podcast/oxymut/episode/oxymut-appel-au-casting/player',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.podcloud.fr/podcast/oxymut/player', 'https://podcloud.fr/podcast/oxymut/player'],
]

describe('podcloud', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(podcloud, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(podcloud.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(podcloud, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(podcloud, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podcloud, [value, expected], true)
    })
  })
})
