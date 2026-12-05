import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { kickstarter } from './kickstarter.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
    'card',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
  [
    'https://www.kickstarter.com/projects/larianstudios/divinity-original-sin-2/widget/video.html',
    'video',
    { creator: 'larianstudios', project: 'divinity-original-sin-2' },
  ],
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html?v=2',
    'card',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
    'card',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
  [
    'https://www.kickstarter.com/projects/claralehenaff/child-of-the-pyre//widget/card.html?v=2',
    'card',
    { creator: 'claralehenaff', project: 'child-of-the-pyre' },
  ],
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html/',
    'video',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark',
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/embed/video.html',
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.js',
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html/extra',
  'https://www.kickstarter.com/creators/78929588/cthulhu-dark/widget/video.html',
  'https://evil.test/projects/78929588/cthulhu-dark/widget/video.html',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.kickstarter.com/projects/2081578473/pillars-of-eternity-lords-of-the-eastern-reach-car/widget/card.html?v=2',
    'https://www.kickstarter.com/projects/2081578473/pillars-of-eternity-lords-of-the-eastern-reach-car/widget/card.html',
  ],
  [
    'https://www.kickstarter.com/projects/ConflictRPG/combat-description-cards-for-storytellers-and-gms/widget/video.html',
    'https://www.kickstarter.com/projects/ConflictRPG/combat-description-cards-for-storytellers-and-gms/widget/video.html',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
  ],
  [
    'https://www.kickstarter.com/projects/claralehenaff/child-of-the-pyre//widget/card.html?v=2',
    'https://www.kickstarter.com/projects/claralehenaff/child-of-the-pyre/widget/card.html',
  ],
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html/',
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html',
  ],
]

describe('kickstarter', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(kickstarter, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(kickstarter.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(kickstarter, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(kickstarter, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(kickstarter, [value, expected], true)
    })
  })
})
