import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { kickstarter } from './kickstarter.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark',
    'card',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/embed/video.html',
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.js',
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html/extra',
  'https://www.kickstarter.com/creators/78929588/cthulhu-dark/widget/video.html',
  'https://evil.test/projects/78929588/cthulhu-dark/widget/video.html',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.kickstarter.com/projects/2081578473/pillars-of-eternity-lords-of-the-eastern-reach-car/widget/card.html?v=2',
    'https://www.kickstarter.com/projects/2081578473/pillars-of-eternity-lords-of-the-eastern-reach-car/widget/card.html',
  ],
  [
    'https://www.kickstarter.com/projects/ConflictRPG/combat-description-cards-for-storytellers-and-gms/widget/video.html',
    'https://www.kickstarter.com/projects/ConflictRPG/combat-description-cards-for-storytellers-and-gms/widget/video.html',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark',
  ],
  [
    'https://www.kickstarter.com/projects/larianstudios/divinity-original-sin-2/widget/video.html',
    'https://www.kickstarter.com/projects/larianstudios/divinity-original-sin-2',
  ],
]

describe('kickstarter', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(kickstarter, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(kickstarter.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(kickstarter, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(kickstarter.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(kickstarter, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(kickstarter, [value, expected], true)
    })
  })
})
