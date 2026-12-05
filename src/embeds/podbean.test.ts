import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { podbean } from './podbean.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb', 'episode', { id: 'wyvke-1aefb6c-pb' }],
  [
    'https://www.podbean.com/player-v2/?i=k4xmn-9228ca-pb&from=pb6admin&skin=1',
    'episode',
    { id: 'k4xmn-9228ca-pb' },
  ],
  ['https://www.podbean.com/media/player/yx4hr-f3d1e1', 'episode', { id: 'yx4hr-f3d1e1' }],
  [
    'https://www.podbean.com/media/player/yx4hr-f3d1e1?from=pb6admin',
    'episode',
    { id: 'yx4hr-f3d1e1' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://podbean.com/media/player/yx4hr-f3d1e1', 'episode', { id: 'yx4hr-f3d1e1' }],
  ['https://www.podbean.com/player-v2?i=wyvke-1aefb6c-pb', 'episode', { id: 'wyvke-1aefb6c-pb' }],
  ['https://www.podbean.com/media/player/yx4hr-f3d1e1/', 'episode', { id: 'yx4hr-f3d1e1' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.podbean.com/media/player/multi?playlist=abc',
  'http://www.podbean.com/media/player/audio/postId/5412166?url=http%3A%2F%2Fthetilehurstend.podbean.com%2Fe%2Fepisode-45%2F',
  'https://www.podbean.com/site/about?i=yx4hr-f3d1e1',
  'https://www.podbean.com/pricing',
  'https://podbean.com.evil.test/media/player/yx4hr-f3d1e1',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb&share=1&fonts=Arial',
    'https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb',
  ],
  [
    'https://www.podbean.com/media/player/yx4hr-f3d1e1?from=pb6admin&download=1',
    'https://www.podbean.com/player-v2/?i=yx4hr-f3d1e1',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://podbean.com/player-v2/?i=wyvke-1aefb6c-pb',
    'https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb',
  ],
  [
    'https://www.podbean.com/media/player/yx4hr-f3d1e1/',
    'https://www.podbean.com/player-v2/?i=yx4hr-f3d1e1',
  ],
]

describe('podbean', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(podbean, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(podbean.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(podbean, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(podbean, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podbean, [value, expected], true)
    })
  })
})
