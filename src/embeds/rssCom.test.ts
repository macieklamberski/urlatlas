import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { rssCom } from './rssCom.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://player.rss.com/allouttabubblegum/2949933?v=2',
    'episode',
    { show: 'allouttabubblegum', episodeId: '2949933' },
  ],
  [
    'https://player.rss.com/allouttabubblegum/2949933?time=30',
    'episode',
    { show: 'allouttabubblegum', episodeId: '2949933', time: '30' },
  ],
  ['https://player.rss.com/allouttabubblegum?v=2', 'podcast', { show: 'allouttabubblegum' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://player.rss.com/allouttabubblegum/2949933/',
    'episode',
    { show: 'allouttabubblegum', episodeId: '2949933' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://player.rss.com/?v=2',
  'https://player.rss.com/allouttabubblegum/latest',
  'https://player.rss.com/allouttabubblegum/2949933/extra?v=2',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.rss.com/allouttabubblegum/2949933',
    'https://player.rss.com/allouttabubblegum/2949933?v=2',
  ],
  [
    'https://player.rss.com/allouttabubblegum/2949933?theme=dark&v=2',
    'https://player.rss.com/allouttabubblegum/2949933?v=2',
  ],
]

describe('rssCom', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(rssCom, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(rssCom.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(rssCom, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(rssCom, [value, key, params], true)
    })
  })
})
