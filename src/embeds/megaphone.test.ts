import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { megaphone } from './megaphone.js'

const playerCases: Array<PlayerCase> = [
  ['https://playlist.megaphone.fm/?e=AUDD4761726018', 'episode', { episodeId: 'AUDD4761726018' }],
  ['https://playlist.megaphone.fm?e=AUDD4761726018', 'episode', { episodeId: 'AUDD4761726018' }],
  [
    'https://playlist.megaphone.fm/?e=FOXM4466927623&start=4580',
    'episode',
    { episodeId: 'FOXM4466927623', start: '4580' },
  ],
  ['https://player.megaphone.fm/?e=VMP9785445903', 'episode', { episodeId: 'VMP9785445903' }],
  ['https://player.megaphone.fm/VMP9785445903', 'episode', { episodeId: 'VMP9785445903' }],
  ['https://playlist.megaphone.fm/?p=NSM7546490835', 'playlist', { showId: 'NSM7546490835' }],
  ['https://playlist.megaphone.fm/?p=sciencevs', 'playlist', { showId: 'sciencevs' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://player.megaphone.fm/ATL3525134210/', 'episode', { episodeId: 'ATL3525134210' }],
]

const refusedPlayerValues: Array<string> = [
  'https://playlist.megaphone.fm/?e=510310',
  'https://playlist.megaphone.fm/?e=glt2131296942',
  'https://playlist.megaphone.fm/?light=true',
  'https://playlist.megaphone.fm/?x=ABC123',
  'https://player.megaphone.fm/settings',
  'https://player.megaphone.fm/VMP9785445903/extra',
  'https://player.megaphone.fm/x/VMP9785445903',
  'https://dcs.megaphone.fm/NPR9963319425.mp3?e=nx-s1-5501163&p=510310',
  'https://traffic.megaphone.fm/cover.png?p=NSM7546490835',
  'https://megaphone.fm.evil.test/?e=AUDD4761726018',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://playlist.megaphone.fm?e=FOXM4466927623&start=4580&utm_source=newsletter',
    'https://playlist.megaphone.fm/?e=FOXM4466927623&start=4580',
  ],
  ['https://player.megaphone.fm/VMP9785445903', 'https://playlist.megaphone.fm/?e=VMP9785445903'],
  [
    'https://player.megaphone.fm/?e=VMP9785445903',
    'https://playlist.megaphone.fm/?e=VMP9785445903',
  ],
  [
    'https://playlist.megaphone.fm/?p=NSM7546490835&light=true',
    'https://playlist.megaphone.fm/?p=NSM7546490835',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://player.megaphone.fm/ATL3525134210/', 'https://playlist.megaphone.fm/?e=ATL3525134210'],
]

describe('megaphone', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(megaphone, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(megaphone.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(megaphone, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(megaphone, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(megaphone, [value, expected], true)
    })
  })
})
