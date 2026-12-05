import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { matterport } from './matterport.js'

const playerCases: Array<PlayerCase> = [
  ['https://my.matterport.com/show/?m=BcjnMUreh6A', 'model', { id: 'BcjnMUreh6A' }],
  ['https://my.matterport.com/show/?m=m3tgB1ogWSE', 'model', { id: 'm3tgB1ogWSE' }],
  [
    'https://my.matterport.com/show/?m=BcjnMUreh6A&ss=29&sr=-.05,1.5',
    'model',
    { id: 'BcjnMUreh6A', ss: '29', sr: '-.05,1.5' },
  ],
  [
    'https://my.matterport.com/show/?m=BcjnMUreh6A&lang=es',
    'model',
    { id: 'BcjnMUreh6A', lang: 'es' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://my.matterport.com/show?m=BcjnMUreh6A', 'model', { id: 'BcjnMUreh6A' }],
]

const refusedPlayerValues: Array<string> = [
  'https://my.matterport.com/show/',
  'https://my.matterport.com/SHOW/?m=BcjnMUreh6A',
  'https://my.matterport.com/embed/show/?m=BcjnMUreh6A',
  'https://my.matterport.com/show/embed/?m=BcjnMUreh6A',
  'https://my.matterport.com/api/v2/player/models/BcjnMUreh6A/thumb/',
  'https://evil.test/show/?m=BcjnMUreh6A',
  'https://my.matterport.com.evil.test/show/?m=BcjnMUreh6A',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://my.matterport.com/show/?m=BcjnMUreh6A&play=1&qs=1&brand=0&ss=29&sr=-.05,1.5&utm_source=feed',
    'https://my.matterport.com/show/?m=BcjnMUreh6A&sr=-.05,1.5&ss=29',
  ],
  ['http://my.matterport.com/show/?m=BcjnMUreh6A', 'https://my.matterport.com/show/?m=BcjnMUreh6A'],
  [
    'https://my.matterport.com/show/?m=BCJNMUREH6A',
    'https://my.matterport.com/show/?m=BCJNMUREH6A',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://my.matterport.com/show?m=BcjnMUreh6A&play=1',
    'https://my.matterport.com/show/?m=BcjnMUreh6A',
  ],
]

describe('matterport', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(matterport, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(matterport.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(matterport, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(matterport, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(matterport, [value, expected], true)
    })
  })
})
