import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { pastebin } from './pastebin.js'

const playerCases: Array<PlayerCase> = [
  ['https://pastebin.com/embed_iframe/jFp3Y1wP', 'paste', { id: 'jFp3Y1wP' }],
  ['https://pastebin.com/embed_js/heGyGJgS', 'paste', { id: 'heGyGJgS' }],
  ['https://pastebin.com/embed_iframe.php?i=FzCyksKn', 'paste', { id: 'FzCyksKn' }],
  ['https://pastebin.com/embed_js.php?i=7v2qkUqr', 'paste', { id: '7v2qkUqr' }],
  ['https://pastebin.com/embed/jFp3Y1wP', 'paste', { id: 'jFp3Y1wP' }],
  ['https://pastebin.com/raw/jFp3Y1wP', 'paste', { id: 'jFp3Y1wP' }],
  ['https://pastebin.com/dl/jFp3Y1wP', 'paste', { id: 'jFp3Y1wP' }],
  ['https://pastebin.com/print/jFp3Y1wP', 'paste', { id: 'jFp3Y1wP' }],
  ['https://pastebin.com/jFp3Y1wP', 'paste', { id: 'jFp3Y1wP' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.pastebin.com/embed_iframe/jFp3Y1wP', 'paste', { id: 'jFp3Y1wP' }],
]

const refusedPlayerValues: Array<string> = [
  'https://pastebin.com/embed_iframe.php',
  'https://pastebin.com/robots.txt',
  'https://pastebin.com/embed_iframe/jFp3Y1wP/raw',
  'https://pastebin.com/EMBED_IFRAME/jFp3Y1wP',
  'https://pastebin.com/embed_iframe/jFp3Y1wP/',
  'https://notpastebin.com/embed_js/AbCd1234',
  'https://pastebin.com.evil.test/embed_iframe/AbCd1234',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://pastebin.com/embed_iframe/jFp3Y1wP?theme=dark',
    'https://pastebin.com/embed_iframe/jFp3Y1wP',
  ],
  ['https://pastebin.com/embed_js/heGyGJgS', 'https://pastebin.com/embed_iframe/heGyGJgS'],
  ['http://pastebin.com/embed_iframe.php?i=agtNppwK', 'https://pastebin.com/embed_iframe/agtNppwK'],
  ['https://pastebin.com/raw/jFp3Y1wP', 'https://pastebin.com/embed_iframe/jFp3Y1wP'],
  ['https://pastebin.com/jFp3Y1wP', 'https://pastebin.com/embed_iframe/jFp3Y1wP'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.pastebin.com/embed_iframe/jFp3Y1wP', 'https://pastebin.com/embed_iframe/jFp3Y1wP'],
]

describe('pastebin', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(pastebin, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(pastebin.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(pastebin, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(pastebin, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(pastebin, [value, expected], true)
    })
  })
})
