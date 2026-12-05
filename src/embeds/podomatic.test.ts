import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { podomatic } from './podomatic.js'

const playerCases: Array<PlayerCase> = [
  ['https://podomatic.com/embed/html5/episode/10076958', 'episode', { id: '10076958' }],
  ['https://podomatic.com/embed/html5/podcast/2295001', 'podcast', { id: '2295001' }],
  [
    'https://podomatic.com/embed/v2/podcast/5476235?episode_id=11083318',
    'episode',
    { podcastId: '5476235', episodeId: '11083318' },
  ],
  ['https://podomatic.com/embed/v2/podcast/5476235', 'podcast', { podcastId: '5476235' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.podomatic.com/embed/html5/episode/10076958?style=small',
    'episode',
    { id: '10076958' },
  ],
  ['https://podomatic.com/embed/html5/episode/10076958/', 'episode', { id: '10076958' }],
]

const refusedPlayerValues: Array<string> = [
  'https://podomatic.com/embed/html5/episode/latest',
  'https://podomatic.com/embed/html5/channel/2295001',
  'https://podomatic.com/embed/html5/2episode/10076958',
  'https://www.podomatic.com/embed/html5/2295001',
  'https://www.podomatic.com/widget/html5/episode/10076958',
  'https://podomatic.com/embed/v2/podcast/..%2F..%2Fadmin?episode_id=11083318',
  'https://evil.test/embed/html5/episode/10076958',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://podomatic.com/embed/html5/episode/10076958?autoplay=false',
    'https://podomatic.com/embed/html5/episode/10076958',
  ],
  [
    'https://podomatic.com/embed/v2/podcast/5476235',
    'https://podomatic.com/embed/v2/podcast/5476235',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.podomatic.com/embed/v2/podcast/5476235?episode_id=11083318&theme=light',
    'https://podomatic.com/embed/v2/podcast/5476235?episode_id=11083318',
  ],
  [
    'https://www.podomatic.com/embed/html5/podcast/2295001',
    'https://podomatic.com/embed/html5/podcast/2295001',
  ],
]

describe('podomatic', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(podomatic, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(podomatic.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(podomatic, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(podomatic, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podomatic, [value, expected], true)
    })
  })
})
