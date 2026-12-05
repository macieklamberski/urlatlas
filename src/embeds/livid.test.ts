import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { livid } from './livid.js'

const playerCases: Array<PlayerCase> = [
  ['https://livid.com/embed/IoMGtM7uIDai', 'video', { id: 'IoMGtM7uIDai' }],
  ['https://livid.com/embed/mqNzsMyf_ORs', 'video', { id: 'mqNzsMyf_ORs' }],
  ['https://livid.com/watch/IoMGtM7uIDai', 'video', { id: 'IoMGtM7uIDai' }],
  [
    'https://livid.com/embed/IoMGtM7uIDai?start_time=30&end_time=60',
    'video',
    { id: 'IoMGtM7uIDai', start_time: '30', end_time: '60' },
  ],
  [
    'https://livid.com/oe/qvN5Xsn5Hh-H/video/451811888',
    'video',
    { account: 'qvN5Xsn5Hh-H', number: '451811888' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://livid.com/EMBED/IoMGtM7uIDai', 'video', { id: 'IoMGtM7uIDai' }],
  ['https://livid.com/embed/IoMGtM7uIDai/', 'video', { id: 'IoMGtM7uIDai' }],
  ['https://www.livid.com/embed/IoMGtM7uIDai', 'video', { id: 'IoMGtM7uIDai' }],
  [
    'https://livid.com/OE/qvN5Xsn5Hh-H/VIDEO/451811888',
    'video',
    { account: 'qvN5Xsn5Hh-H', number: '451811888' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://livid.com/',
  'https://livid.com/watch/',
  'https://livid.com/channel/watch/IoMGtM7uIDai',
  'https://livid.com/oe/qvN5Xsn5Hh-H/video/',
  'https://livid.com/oe/qvN5Xsn5Hh-H/videos/451811888',
  'https://evil.test/embed/IoMGtM7uIDai',
  'https://livid.com.evil.test/embed/IoMGtM7uIDai',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://livid.com/embed/IoMGtM7uIDai?dnt=true&loop=true&utm_source=feed',
    'https://livid.com/embed/IoMGtM7uIDai?loop=true',
  ],
  ['https://livid.com/watch/IoMGtM7uIDai', 'https://livid.com/embed/IoMGtM7uIDai'],
  ['http://livid.com/embed/IoMGtM7uIDai', 'https://livid.com/embed/IoMGtM7uIDai'],
  ['https://livid.com/embed/IoMGtM7uIDai#t=42', 'https://livid.com/embed/IoMGtM7uIDai#t=42'],
  [
    'https://livid.com/oe/qvN5Xsn5Hh-H/video/451811888?autoplay=1',
    'https://livid.com/oe/qvN5Xsn5Hh-H/video/451811888',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.livid.com/Watch/IoMGtM7uIDai/', 'https://livid.com/embed/IoMGtM7uIDai'],
]

describe('livid', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(livid, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(livid.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(livid, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(livid, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(livid, [value, expected], true)
    })
  })
})
