import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { podbean } from './podbean.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://podbean.com/media/player/yx4hr-f3d1e1', 'episode', { id: 'yx4hr-f3d1e1' }],
  ['https://www.podbean.com/player-v2?i=wyvke-1aefb6c-pb', 'episode', { id: 'wyvke-1aefb6c-pb' }],
  ['https://www.podbean.com/media/player/yx4hr-f3d1e1/', 'episode', { id: 'yx4hr-f3d1e1' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.podbean.com/media/player/multi?playlist=abc',
  'http://www.podbean.com/media/player/audio/postId/5412166?url=http%3A%2F%2Fthetilehurstend.podbean.com%2Fe%2Fepisode-45%2F',
  'https://www.podbean.com/site/about?i=yx4hr-f3d1e1',
  'https://www.podbean.com/pricing',
  'https://podbean.com.evil.test/media/player/yx4hr-f3d1e1',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb&share=1&fonts=Arial',
    'https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb',
  ],
  [
    'https://www.podbean.com/media/player/yx4hr-f3d1e1?from=pb6admin&download=1',
    'https://www.podbean.com/player-v2/?i=yx4hr-f3d1e1',
  ],
  [
    'https://www.podbean.com/media/player/gwvw7-f640a0&?from=usersite&skin=1',
    'https://www.podbean.com/player-v2/?i=gwvw7-f640a0',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(podbean, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(podbean.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(podbean, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(podbean, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podbean, [value, expected], true)
    })
  })
})
