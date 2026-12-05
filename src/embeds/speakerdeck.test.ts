import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { speakerdeck } from './speakerdeck.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://speakerdeck.com/player/40746bbd65b944eb848e90ab1be552c0',
    'deck',
    { id: '40746bbd65b944eb848e90ab1be552c0' },
  ],
  [
    'https://speakerdeck.com/player/40746bbd65b944eb848e90ab1be552c0?slide=21',
    'deck',
    { id: '40746bbd65b944eb848e90ab1be552c0', slide: '21' },
  ],
  [
    'https://speakerdeck.com/player/4f2b3c1d5e6a7b8c9d0e1f2a',
    'deck',
    { id: '4f2b3c1d5e6a7b8c9d0e1f2a' },
  ],
  [
    'https://speakerdeck.com/embed/4e79b461c9bdcb003f00331d',
    'deck',
    { id: '4e79b461c9bdcb003f00331d' },
  ],
  [
    'https://speakerdeck.com/embed/4ee19eec04357e0050004017.js',
    'deck',
    { id: '4ee19eec04357e0050004017' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://speakerdeck.com/PLAYER/40746bbd65b944eb848e90ab1be552c0',
    'deck',
    { id: '40746bbd65b944eb848e90ab1be552c0' },
  ],
  [
    'https://speakerdeck.com/player/40746bbd65b944eb848e90ab1be552c0/',
    'deck',
    { id: '40746bbd65b944eb848e90ab1be552c0' },
  ],
  [
    'https://www.speakerdeck.com/player/40746bbd65b944eb848e90ab1be552c0',
    'deck',
    { id: '40746bbd65b944eb848e90ab1be552c0' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://speakerdeck.com/user/some-deck',
  'https://speakerdeck.com/embed/',
  'https://speakerdeck.com/assets/embed.js',
  'https://speakerdeck.com/player/4ee19eec04357e0050004017.js',
  'https://speakerdeck.com/embed/4ee19eec04357e0050004017.js/extra',
  'https://speakerdeck.com/x/embed/4ee19eec04357e0050004017.js',
  'https://evil.test/player/40746bbd65b944eb848e90ab1be552c0',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://speakerdeck.com/embed/4e79b461c9bdcb003f00331d?size=preview',
    'https://speakerdeck.com/player/4e79b461c9bdcb003f00331d',
  ],
  [
    'http://speakerdeck.com/embed/4ee19eec04357e0050004017.js',
    'https://speakerdeck.com/player/4ee19eec04357e0050004017',
  ],
  [
    'https://speakerdeck.com/player/40746bbd65b944eb848e90ab1be552c0?slide=21&title=false',
    'https://speakerdeck.com/player/40746bbd65b944eb848e90ab1be552c0?slide=21',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.speakerdeck.com/player/40746bbd65b944eb848e90ab1be552c0/',
    'https://speakerdeck.com/player/40746bbd65b944eb848e90ab1be552c0',
  ],
]

describe('speakerdeck', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(speakerdeck, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(speakerdeck.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(speakerdeck, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(speakerdeck, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(speakerdeck, [value, expected], true)
    })
  })
})
