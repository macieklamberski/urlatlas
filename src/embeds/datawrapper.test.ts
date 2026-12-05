import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { datawrapper } from './datawrapper.js'

const playerCases: Array<PlayerCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y/3/', 'chart', { id: '8sk4Y', version: '3' }],
  ['https://datawrapper.dwcdn.net/8sk4Y/', 'chart', { id: '8sk4Y' }],
  ['https://datawrapper.dwcdn.net/5AYa4/embed.js', 'chart', { id: '5AYa4' }],
  ['https://datawrapper.dwcdn.net/8sk4Y/full.png', 'chart', { id: '8sk4Y' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y', 'chart', { id: '8sk4Y' }],
  ['https://datawrapper.dwcdn.net/b0fHe/1', 'chart', { id: 'b0fHe', version: '1' }],
]

const refusedPlayerValues: Array<string> = [
  'https://datawrapper.dwcdn.net/',
  'https://datawrapper.dwcdn.net/8sk4Y/latest/',
  'https://datawrapper.dwcdn.net/8sk4Y/3/full.png',
  'https://evil.test/8sk4Y/3/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y/3/?abcd=1', 'https://datawrapper.dwcdn.net/8sk4Y/3/'],
  ['https://datawrapper.dwcdn.net/8sk4Y/full.png', 'https://datawrapper.dwcdn.net/8sk4Y/'],
  ['https://datawrapper.dwcdn.net/5AYa4/embed.js', 'https://datawrapper.dwcdn.net/5AYa4/'],
  [
    'https://datawrapper.dwcdn.net/AbCdE/2/#?secret=tok3n',
    'https://datawrapper.dwcdn.net/AbCdE/2/#?secret=tok3n',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y', 'https://datawrapper.dwcdn.net/8sk4Y/'],
]

describe('datawrapper', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(datawrapper, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(datawrapper.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(datawrapper, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(datawrapper, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(datawrapper, [value, expected], true)
    })
  })
})
