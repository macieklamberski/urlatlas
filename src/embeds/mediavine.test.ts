import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { mediavine } from './mediavine.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.mediavine.com/videos/dx6ydyrbrjbbu2tncqzi/iframe',
    'video',
    { id: 'dx6ydyrbrjbbu2tncqzi' },
  ],
  [
    'https://video.mediavine.com/videos/dx6ydyrbrjbbu2tncqzi.js',
    'video',
    { id: 'dx6ydyrbrjbbu2tncqzi' },
  ],
  [
    'https://video.mediavine.com/videos/g14l64f4ixtzzffxbm1o.js',
    'video',
    { id: 'g14l64f4ixtzzffxbm1o' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://video.mediavine.com/videos/',
  'https://video.mediavine.com/videos/dx6ydyrbrjbbu2tncqzi.js/extra',
  'https://video.mediavine.com/videos/x/videos/dx6ydyrbrjbbu2tncqzi.js',
  'https://scripts.mediavine.com/tags/example.js',
  'https://evil.test/videos/dx6ydyrbrjbbu2tncqzi.js',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://video.mediavine.com/videos/dx6ydyrbrjbbu2tncqzi.js',
    'https://embed.mediavine.com/videos/dx6ydyrbrjbbu2tncqzi/iframe',
  ],
  [
    'https://embed.mediavine.com/videos/t9z9zameefjmqvtghsvu/iframe?autoplay=1',
    'https://embed.mediavine.com/videos/t9z9zameefjmqvtghsvu/iframe',
  ],
  [
    'http://embed.mediavine.com/videos/decp0ejel1ozsqy4i63s/iframe',
    'https://embed.mediavine.com/videos/decp0ejel1ozsqy4i63s/iframe',
  ],
]

describe('mediavine', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(mediavine, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(mediavine.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(mediavine, [value, expected], false)
  })
})
