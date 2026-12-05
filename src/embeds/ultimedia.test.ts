import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { ultimedia } from './ultimedia.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01357940/src/ml3ffr/',
    'video',
    { accountKey: '01357940', videoId: 'ml3ffr' },
  ],
  [
    'http://www.ultimedia.com/deliver/generic/iframe/mdtk/01999636/src/83vrlm/',
    'video',
    { accountKey: '01999636', videoId: '83vrlm' },
  ],
  [
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01357940/src/ml3ffr/zone/1/showtitle/1/',
    'video',
    { accountKey: '01357940', videoId: 'ml3ffr' },
  ],
  [
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01999636/src/83vrlm/autoplay/no/',
    'video',
    { accountKey: '01999636', videoId: '83vrlm' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01357940/src/ml3ffr',
    'video',
    { accountKey: '01357940', videoId: 'ml3ffr' },
  ],
  [
    'https://ultimedia.com/deliver/generic/iframe/mdtk/01357940/src/ml3ffr/',
    'video',
    { accountKey: '01357940', videoId: 'ml3ffr' },
  ],
  [
    'https://www.ultimedia.com/DELIVER/GENERIC/IFRAME/MDTK/01357940/SRC/ml3ffr/',
    'video',
    { accountKey: '01357940', videoId: 'ml3ffr' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01357940/',
  'https://www.ultimedia.com/deliver/generic/iframe/src/ml3ffr/',
  'https://www.ultimedia.com/deliver/musique/iframe/mdtk/01999636/src/83vrlm/',
  'https://www.ultimedia.com/x/deliver/generic/iframe/mdtk/01999636/src/83vrlm/',
  'https://www.ultimedia.com/deliver/generic/iframe/xmdtk/01357940/src/ml3ffr/',
  'https://www.ultimedia.com/deliver/generic/iframe/xmdtk/01357940/src/ml3ffr/zone/1/',
  'http://www.ultimedia.com/swf/iframe_pub.php?id=x5ll53&mdtk=04516441',
  'https://evil.test/deliver/generic/iframe/mdtk/01357940/src/ml3ffr/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://www.ultimedia.com/deliver/generic/iframe/mdtk/01999636/src/83vrlm/?utm_source=newsletter',
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01999636/src/83vrlm/',
  ],
  [
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01357940/src/ml3ffr/zone/1/showtitle/1/',
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01357940/src/ml3ffr/',
  ],
  [
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01999636/src/83vrlm/muteForced/1/',
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01999636/src/83vrlm/',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://ultimedia.com/deliver/generic/iframe/mdtk/01357940/src/ml3ffr',
    'https://www.ultimedia.com/deliver/generic/iframe/mdtk/01357940/src/ml3ffr/',
  ],
]

describe('ultimedia', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(ultimedia, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(ultimedia.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ultimedia, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(ultimedia, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ultimedia, [value, expected], true)
    })
  })
})
