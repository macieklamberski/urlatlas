import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { transistor } from './transistor.js'

const playerCases: Array<PlayerCase> = [
  ['https://share.transistor.fm/e/c3be87f9', 'episode', { id: 'c3be87f9' }],
  ['https://share.transistor.fm/e/c3be87f9/dark', 'episode', { id: 'c3be87f9', option: 'dark' }],
  ['https://share.transistor.fm/s/c3be87f9', 'episode', { id: 'c3be87f9' }],
  ['https://share.transistor.fm/e/megamaker/latest', 'latest', { slug: 'megamaker' }],
  ['https://share.transistor.fm/e/megamaker/playlist', 'playlist', { slug: 'megamaker' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://share.transistor.fm/e/megamaker/Latest', 'latest', { slug: 'megamaker' }],
  ['https://share.transistor.fm/e/c3be87f9/', 'episode', { id: 'c3be87f9' }],
]

const refusedPlayerValues: Array<string> = [
  'https://share.transistor.fm/e/c3be87f9.mp3',
  'https://share.transistor.fm/s/668ca5be.mp3',
  'https://share.transistor.fm/s/668ca5be/8a7b6c5d.vtt',
  'https://share.transistor.fm/e',
  'https://share.transistor.fm/pricing',
  'https://evil.test/e/c3be87f9',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://share.transistor.fm/s/c3be87f9', 'https://share.transistor.fm/e/c3be87f9'],
  ['https://share.transistor.fm/e/c3be87f9/dark', 'https://share.transistor.fm/e/c3be87f9'],
  [
    'https://share.transistor.fm/e/9c9c187c#t=20m55s',
    'https://share.transistor.fm/e/9c9c187c#t=20m55s',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://share.transistor.fm/e/megamaker/Latest',
    'https://share.transistor.fm/e/megamaker/latest',
  ],
]

describe('transistor', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(transistor, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(transistor.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(transistor, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(transistor, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(transistor, [value, expected], true)
    })
  })
})
