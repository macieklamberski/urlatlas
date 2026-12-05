import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { patronite } from './patronite.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://patronite.pl/widget/strajk/114344/small/light/colorful',
    'widget',
    { slug: 'strajk', id: '114344' },
  ],
  [
    'https://patronite.pl/widget/strajk/114344/small/FF3E3E/FEFFF8',
    'widget',
    { slug: 'strajk', id: '114344', size: 'small', foreground: 'FF3E3E', background: 'FEFFF8' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://patronite.pl/widget/strajk/114344/small/light/colorful/',
    'widget',
    { slug: 'strajk', id: '114344' },
  ],
  [
    'https://www.patronite.pl/widget/strajk/114344/small/light/colorful',
    'widget',
    { slug: 'strajk', id: '114344' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://patronite.pl/kategoria/34/podcast',
  'https://patronite.pl/widget/strajk',
  'https://patronite.pl/strajk',
  'https://evil.test/widget/strajk/114344/small/FF3E3E/FEFFF8',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://patronite.pl/widget/strajk/114344/small/FF3E3E/FEFFF8',
    'https://patronite.pl/widget/strajk/114344/small/light/colorful',
  ],
  [
    'https://patronite.pl/widget/czlowiekplus/667937/small/light/colorful?description=Dzi%C4%99kuj%C4%99%20za%20Twoje%20wsparcie!',
    'https://patronite.pl/widget/czlowiekplus/667937/small/light/colorful',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.patronite.pl/widget/strajk/114344/small/FF3E3E/FEFFF8/',
    'https://patronite.pl/widget/strajk/114344/small/light/colorful',
  ],
]

describe('patronite', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(patronite, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(patronite.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(patronite, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(patronite, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(patronite, [value, expected], true)
    })
  })
})
