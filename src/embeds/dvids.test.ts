import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { dvids } from './dvids.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.dvidshub.net/video/embed/549765', 'video', { id: '549765' }],
  ['https://www.dvidshub.net/video/embed/549765a', 'video', { id: '549765a' }],
  ['https://www.dvidshub.net/video/549765', 'video', { id: '549765' }],
  [
    'https://www.dvidshub.net/video/549765/102nd-intelligence-wing-airmen-provide-disaster-relief',
    'video',
    { id: '549765', slug: '102nd-intelligence-wing-airmen-provide-disaster-relief' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['http://dvidshub.net/video/embed/663649', 'video', { id: '663649' }],
  ['https://www.dvidshub.net/VIDEO/EMBED/549765', 'video', { id: '549765' }],
  ['https://www.dvidshub.net/video/embed/549765/', 'video', { id: '549765' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.dvidshub.net/unit/video/embed/549765',
  'https://www.dvidshub.net/video/embed/549765/extra',
  'https://www.dvidshub.net/webcast/embed/12345',
  'https://evil.test/video/embed/655485',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.dvidshub.net/video/embed/655485?autoplay=1&utm_source=feed',
    'https://www.dvidshub.net/video/embed/655485',
  ],
  [
    'https://www.dvidshub.net/video/549765/102nd-intelligence-wing-airmen-provide-disaster-relief',
    'https://www.dvidshub.net/video/embed/549765',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['http://dvidshub.net/video/embed/663649', 'https://www.dvidshub.net/video/embed/663649'],
  ['https://www.dvidshub.net/VIDEO/EMBED/549765', 'https://www.dvidshub.net/video/embed/549765'],
]

describe('dvids', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(dvids, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(dvids.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(dvids, [value, expected], false)
  })

  it('should build the player of a video', () => {
    const value = { id: '549765' }
    const expected = 'https://www.dvidshub.net/video/embed/549765'

    expect(dvids.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(dvids, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(dvids, [value, expected], true)
    })
  })
})
