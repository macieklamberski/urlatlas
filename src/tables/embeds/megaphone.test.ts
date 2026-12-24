import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { megaphone } from './megaphone.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://player.megaphone.fm/ATL3525134210/', 'episode', { episodeId: 'ATL3525134210' }],
]

const refusedEmbedValues: Array<string> = [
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

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://player.megaphone.fm/ATL3525134210/', 'https://playlist.megaphone.fm/?e=ATL3525134210'],
]

describe('megaphone', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(megaphone, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(megaphone.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(megaphone, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(megaphone, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(megaphone, [value, expected], true)
    })
  })
})
