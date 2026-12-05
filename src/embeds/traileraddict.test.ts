import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { traileraddict } from './traileraddict.js'

const playerCases: Array<PlayerCase> = [
  ['https://traileraddict.com/iframe.php?id=20301', 'video', { id: '20301' }],
  ['https://traileraddict.com/emd/13259', 'video', { id: '13259' }],
  ['https://traileraddict.com/emb/15437', 'video', { id: '15437' }],
  ['https://traileraddict.com/emd/13259a', 'video', { id: '13259a' }],
  [
    'https://traileraddict.com/watch/13259/untitled/trailer',
    'video',
    { id: '13259', slug: 'untitled', kind: 'trailer' },
  ],
  ['https://traileraddict.com/watch/13259', 'video', { id: '13259' }],
  ['http://v.traileraddict.com/96331', 'video', { id: '96331' }],
  ['https://v.traileraddict.com/119230a', 'video', { id: '119230a' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['http://www.traileraddict.com/emd/13259', 'video', { id: '13259' }],
  ['https://www.traileraddict.com/iframe.php?id=13259', 'video', { id: '13259' }],
  ['https://traileraddict.com/IFRAME.PHP?id=13259', 'video', { id: '13259' }],
  ['https://traileraddict.com/EMD/13259', 'video', { id: '13259' }],
]

const refusedPlayerValues: Array<string> = [
  'https://traileraddict.com/iframe.php',
  'https://traileraddict.com/emx/13259',
  'https://traileraddict.com/emd/',
  'https://traileraddict.com/emd/13259/extra',
  'https://traileraddict.com/119230',
  'https://v.traileraddict.com/',
  'https://v.traileraddict.com/119230/extra',
  'https://evil.test/emd/20301',
  'https://traileraddict.com.evil.test/emd/20301',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://traileraddict.com/iframe.php?id=11188&autoplay=1&utm_source=feed',
    'https://traileraddict.com/iframe.php?id=11188',
  ],
  ['http://traileraddict.com/iframe.php?id=13259', 'https://traileraddict.com/iframe.php?id=13259'],
  ['https://traileraddict.com/emd/13259', 'https://traileraddict.com/iframe.php?id=13259'],
  ['https://traileraddict.com/emb/15437', 'https://traileraddict.com/iframe.php?id=15437'],
  [
    'https://traileraddict.com/watch/15437/avatar/international-trailer',
    'https://traileraddict.com/iframe.php?id=15437',
  ],
  ['http://v.traileraddict.com/96331', 'https://traileraddict.com/iframe.php?id=96331'],
  ['https://v.traileraddict.com/104947#t=5', 'https://traileraddict.com/iframe.php?id=104947'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['http://www.traileraddict.com/emd/13259', 'https://traileraddict.com/iframe.php?id=13259'],
  [
    'https://traileraddict.com/IFRAME.PHP?id=13259',
    'https://traileraddict.com/iframe.php?id=13259',
  ],
  ['https://traileraddict.com/EMD/13259', 'https://traileraddict.com/iframe.php?id=13259'],
]

describe('traileraddict', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(traileraddict, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(traileraddict.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(traileraddict, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(traileraddict, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(traileraddict, [value, expected], true)
    })
  })
})
