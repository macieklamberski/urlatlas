import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { crowdsignal } from './crowdsignal.js'

const playerCases: Array<PlayerCase> = [
  ['https://poll.fm/17125374/embed', 'poll', { pollId: '17125374' }],
  ['https://poll.fm/63575/embed', 'poll', { pollId: '63575' }],
  ['https://poll.fm/17125374', 'poll', { pollId: '17125374' }],
  [
    'https://secure.polldaddy.com/p/17125374.js',
    'poll',
    { scheme: 'https', host: 'secure.polldaddy.com', pollId: '17125374' },
  ],
  [
    'https://static.polldaddy.com/p/1804433.js',
    'poll',
    { scheme: 'https', host: 'static.polldaddy.com', pollId: '1804433' },
  ],
  [
    'https://polldaddy.com/poll/1804433/',
    'poll',
    { scheme: 'https', host: 'polldaddy.com', pollId: '1804433' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://poll.fm/17125374/embed/', 'poll', { pollId: '17125374' }],
  [
    'http://www.polldaddy.com/p/63575.js',
    'poll',
    { scheme: 'http', host: 'polldaddy.com', pollId: '63575' },
  ],
  [
    'https://www.polldaddy.com/poll/1804433/',
    'poll',
    { scheme: 'https', host: 'polldaddy.com', pollId: '1804433' },
  ],
  [
    'https://polldaddy.com/poll/1804433',
    'poll',
    { scheme: 'https', host: 'polldaddy.com', pollId: '1804433' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://poll.fm/embed',
  'https://poll.fm/embed/embed',
  'https://poll.fm/about',
  'https://poll.fm/1333a/embed',
  'https://poll.fm/17125374/results',
  'https://poll.fm/17125374/embed/extra',
  'https://poll.fm/x/17125374/embed',
  'https://secure.polldaddy.com/p/embed.js',
  'https://secure.polldaddy.com/p/13332507.jsx',
  'https://secure.polldaddy.com/p/x/p/13332507.js',
  'https://polldaddy.com/poll/1804433/extra',
  'https://polldaddy.com/x/poll/1804433/',
  'http://www.polldaddy.com/poll.swf',
  'https://evil.test/17125374/embed',
  'https://evil.test/p/13332507.js',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://poll.fm/17125374', 'https://poll.fm/17125374/embed'],
  ['https://poll.fm/17125374/embed?utm_source=twitter', 'https://poll.fm/17125374/embed'],
  ['https://poll.fm/15364010/embed?fontsize=medium', 'https://poll.fm/15364010/embed'],
  ['https://secure.polldaddy.com/p/17125374.js', 'https://poll.fm/17125374/embed'],
  ['https://polldaddy.com/poll/1804433/', 'https://poll.fm/1804433/embed'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://poll.fm/17125374/embed/', 'https://poll.fm/17125374/embed'],
  ['http://www.polldaddy.com/p/63575.js', 'https://poll.fm/63575/embed'],
]

describe('crowdsignal', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(crowdsignal, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(crowdsignal.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(crowdsignal, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(crowdsignal, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(crowdsignal, [value, expected], true)
    })
  })
})
