import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { hearthis } from './hearthis.js'

const playerCases: Array<PlayerCase> = [
  ['https://app.hearthis.at/embed/14462056/', 'track', { trackId: '14462056' }],
  [
    'https://hearthis.at/embed/43067/',
    'track',
    { host: 'hearthis.at', trackId: '43067', scheme: 'https' },
  ],
  [
    'https://www.hearthis.at/embed/14462056/',
    'track',
    { host: 'www.hearthis.at', trackId: '14462056', scheme: 'https' },
  ],
  [
    'https://hearthis.at/embed/43067/transparent_black/',
    'track',
    { host: 'hearthis.at', trackId: '43067', theme: 'transparent_black', scheme: 'https' },
  ],
  ['https://app.hearthis.at/set/418439/embed/', 'set', { setId: '418439' }],
  ['https://app.hearthis.at/set/102394-9149715/embed/', 'set', { setId: '102394-9149715' }],
  [
    'https://hearthis.at/set/418439/embed/',
    'set',
    { host: 'hearthis.at', setId: '418439', scheme: 'https' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://app.hearthis.at/EMBED/43067/', 'track', { trackId: '43067' }],
  ['https://app.hearthis.at/embed/14462056', 'track', { trackId: '14462056' }],
  ['https://app.hearthis.at/SET/418439/EMBED/', 'set', { setId: '418439' }],
]

const refusedPlayerValues: Array<string> = [
  'https://hearthis.at/embed/',
  'https://hearthis.at/set/',
  'https://hearthis.at/set/418439-8790044/',
  'https://hearthis.at/set/418439-8790044/embed/oAj31/',
  'https://hearthis.at/playlist/418439/embed/',
  'https://hearthis.at/conrad.mildner/embed/43067/',
  'https://hearthis.at/conrad.mildner/die-abspanner-8-godzilla-edge-of-tomorrow-xmen/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://app.hearthis.at/embed/14462056/transparent/?autoplay=1',
    'https://app.hearthis.at/embed/14462056/',
  ],
  [
    'https://hearthis.at/embed/609376/transparent/?hcolor=&color=&style=2&autoplay=0&css=',
    'https://app.hearthis.at/embed/609376/',
  ],
  [
    'https://app.hearthis.at/set/102394-9149715/embed/?hcolor=12e84b&autoplay=0&css=',
    'https://app.hearthis.at/set/102394-9149715/embed/',
  ],
  ['https://hearthis.at/set/418439/embed/', 'https://app.hearthis.at/set/418439/embed/'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://app.hearthis.at/EMBED/43067/', 'https://app.hearthis.at/embed/43067/'],
  ['https://app.hearthis.at/SET/418439/EMBED/', 'https://app.hearthis.at/set/418439/embed/'],
]

describe('hearthis', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(hearthis, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(hearthis.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(hearthis, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(hearthis, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(hearthis, [value, expected], true)
    })
  })
})
