import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { imgflip } from './imgflip.js'

const playerCases: Array<PlayerCase> = [
  ['https://imgflip.com/embed/5gh77x', 'gif', { id: '5gh77x' }],
  ['https://imgflip.com/gif/5ns8ip', 'gif', { scheme: 'https', id: '5ns8ip' }],
  ['https://i.imgflip.com/1dp0s5.gif', 'gif', { scheme: 'https', id: '1dp0s5' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://imgflip.com/embed/1dp0s5/', 'gif', { id: '1dp0s5' }],
  ['https://www.imgflip.com/embed/5gh77x', 'gif', { id: '5gh77x' }],
]

const refusedPlayerValues: Array<string> = [
  'https://imgflip.com/embed/1dp0s5/extra',
  'https://imgflip.com/x/embed/1dp0s5',
  'https://imgflip.com/clip/1dp0s5',
  'https://i.imgflip.com/embed/1dp0s5',
  'https://evil.test/embed/1dp0s5',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://imgflip.com/gif/5gh77x', 'https://imgflip.com/embed/5gh77x'],
  ['https://i.imgflip.com/5ns8ip.gif', 'https://imgflip.com/embed/5ns8ip'],
  ['https://imgflip.com/embed/1DP0S5x', 'https://imgflip.com/embed/1DP0S5x'],
  ['https://i.imgflip.com/..%2Fx.gif', 'https://imgflip.com/embed/..%2Fx'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://imgflip.com/EMBED/5gh77x', 'https://imgflip.com/embed/5gh77x'],
  ['https://www.imgflip.com/embed/5gh77x/', 'https://imgflip.com/embed/5gh77x'],
]

describe('imgflip', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(imgflip, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(imgflip.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(imgflip, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(imgflip, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(imgflip, [value, expected], true)
    })
  })
})
