import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { megatv } from './megatv.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.megatv.com/embed/?p=2020687366', 'video', { id: '2020687366' }],
  ['http://www.megatv.com/embed/?p=38626813', 'video', { id: '38626813' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://megatv.com/embed/?p=2020687366', 'video', { id: '2020687366' }],
  ['https://www.megatv.com/embed?p=2020687366', 'video', { id: '2020687366' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.megatv.com/embed/',
  'https://www.megatv.com/?p=687366',
  'https://www.megatv.com/EMBED/?p=2020687366',
  'https://www.megatv.com/embed/?P=2020687366',
  'https://evil.test/embed/?p=2020687366',
  'https://www.megatv.com.evil.test/embed/?p=2020687366',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.megatv.com/embed/?p=2020747515&autoplay=1',
    'https://www.megatv.com/embed/?p=2020747515',
  ],
  ['http://www.megatv.com/embed/?p=2020687366', 'https://www.megatv.com/embed/?p=2020687366'],
  ['https://www.megatv.com/embed/?p=evil', 'https://www.megatv.com/embed/?p=evil'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://megatv.com/embed/?p=2020687366', 'https://www.megatv.com/embed/?p=2020687366'],
  ['https://www.megatv.com/embed?p=2020687366', 'https://www.megatv.com/embed/?p=2020687366'],
]

describe('megatv', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(megatv, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(megatv.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(megatv, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(megatv, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(megatv, [value, expected], true)
    })
  })
})
