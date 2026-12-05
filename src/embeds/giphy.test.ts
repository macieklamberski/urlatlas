import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { giphy } from './giphy.js'

const playerCases: Array<PlayerCase> = [
  ['https://giphy.com/embed/3o7TKSjRrfIPjeiVyM', 'gif', { id: '3o7TKSjRrfIPjeiVyM' }],
  [
    'https://giphy.com/gifs/funny-cat-3o7TKSjRrfIPjeiVyM',
    'gif',
    { scheme: 'https', slug: 'funny-cat', id: '3o7TKSjRrfIPjeiVyM' },
  ],
  [
    'https://giphy.com/gifs/3o6vXH7qktAzV4fJss',
    'gif',
    { scheme: 'https', id: '3o6vXH7qktAzV4fJss' },
  ],
  [
    'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'gif',
    { scheme: 'https', media: 'media', id: '3o7TKMt1VVNkHV2PaE' },
  ],
  [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Q/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'gif',
    { scheme: 'https', media: 'media4', cid: 'Y2lkPTc5MGI3NjExZ2Q', id: '3o7TKMt1VVNkHV2PaE' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://giphy.com/embed/3o7TKSjRrfIPjeiVyM/', 'gif', { id: '3o7TKSjRrfIPjeiVyM' }],
]

const refusedPlayerValues: Array<string> = [
  'https://giphy.com/about',
  'https://giphy.com/x/embed/abc123',
  'https://giphy.com/gifs/abc_def.x',
  'https://media.giphy.com/media/abc_def.x/giphy.gif',
  'https://evil.test/embed/abc123?giphy.com/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://giphy.com/gifs/funny-cat-3o7TKSjRrfIPjeiVyM',
    'https://giphy.com/embed/3o7TKSjRrfIPjeiVyM',
  ],
  [
    'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE/twitter/iframe',
    'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE',
  ],
  [
    'https://media.giphy.com/media/3o7TKSjRrfIPjeiVyM/giphy.gif',
    'https://giphy.com/embed/3o7TKSjRrfIPjeiVyM',
  ],
  [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Q/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE',
  ],
  [
    'http://giphy.com/embed/3o6vXH7qktAzV4fJss?html5=true',
    'https://giphy.com/embed/3o6vXH7qktAzV4fJss',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://giphy.com/EMBED/3o7TKSjRrfIPjeiVyM', 'https://giphy.com/embed/3o7TKSjRrfIPjeiVyM'],
]

describe('giphy', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(giphy, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(giphy.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(giphy, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(giphy, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(giphy, [value, expected], true)
    })
  })
})
