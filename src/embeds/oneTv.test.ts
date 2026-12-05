import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { oneTv } from './oneTv.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.1tv.ru/embed/80103:12', 'video', { id: '80103', type: '12' }],
  ['https://www.1tv.ru/embed/554646:11', 'video', { id: '554646', type: '11' }],
  ['https://www.1tv.ru/embed/147417:12?t=30', 'video', { id: '147417', type: '12', t: '30' }],
  ['http://www.1tv.ru/newsvideo/173017', 'video', { id: '173017' }],
  ['https://www.1tv.ru/i_newsvideo/281258', 'video', { id: '281258' }],
  ['http://www.1tv.ru/i_video/92965', 'video', { id: '92965' }],
  ['http://www.1tv.ru/promoovideo/56965', 'video', { id: '56965' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://1tv.ru/embed/34890:12', 'video', { id: '34890', type: '12' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.1tv.ru/embed/',
  'https://www.1tv.ru/embed/147417',
  'https://www.1tv.ru/embed/147417:12/extra',
  'https://www.1tv.ru/embeds/147417:12',
  'https://www.1tv.ru/x/embed/147417:12',
  'http://www.1tv.ru/oldnewsvideo/173017',
  'http://www.1tv.ru/addclick/',
  'https://evil.test/embed/147417:12',
  'https://www.1tv.ru.evil.test/embed/147417:12',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.1tv.ru/embed/147417:12?start=auto&t=30&utm_source=feed',
    'https://www.1tv.ru/embed/147417:12?t=30',
  ],
  ['https://www.1tv.ru/embed/56965:15', 'https://www.1tv.ru/embed/56965:15'],
  ['http://www.1tv.ru/newsvideo/173017', 'https://www.1tv.ru/embed/173017:1'],
  ['https://www.1tv.ru/i_newsvideo/281258', 'https://www.1tv.ru/embed/281258:17'],
  ['http://www.1tv.ru/i_video/92965', 'https://www.1tv.ru/embed/92965:15'],
  ['http://www.1tv.ru/promoovideo/56965', 'https://www.1tv.ru/embed/56965:15'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://1tv.ru/embed/34890:12', 'https://www.1tv.ru/embed/34890:12'],
]

describe('oneTv', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(oneTv, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(oneTv.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(oneTv, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(oneTv, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(oneTv, [value, expected], true)
    })
  })
})
