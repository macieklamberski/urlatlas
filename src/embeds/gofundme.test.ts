import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { gofundme } from './gofundme.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large',
    'campaign',
    { slug: 'burundi-education-foundation' },
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation/widget/medium',
    'campaign',
    {
      scheme: 'https',
      host: 'www.gofundme.com',
      slug: 'burundi-education-foundation',
      size: 'medium',
    },
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation/widget/small',
    'campaign',
    {
      scheme: 'https',
      host: 'www.gofundme.com',
      slug: 'burundi-education-foundation',
      size: 'small',
    },
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large?sharesheet=campaign_page',
    'campaign',
    { slug: 'burundi-education-foundation' },
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation',
    'campaign',
    { scheme: 'https', host: 'www.gofundme.com', slug: 'burundi-education-foundation' },
  ],
  [
    'https://gofundme.com/f/burundi-education-foundation/widget/large',
    'campaign',
    {
      scheme: 'https',
      host: 'gofundme.com',
      slug: 'burundi-education-foundation',
      size: 'large',
    },
  ],
  [
    'https://www.gofundme.com/f/BURUNDI-EDUCATION-FOUNDATION/widget/large',
    'campaign',
    { slug: 'BURUNDI-EDUCATION-FOUNDATION' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.gofundme.com/f/life-changing-treatment-for-shelbys-ms/widget/large/',
    'campaign',
    { slug: 'life-changing-treatment-for-shelbys-ms' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.gofundme.com/f/',
  'https://www.gofundme.com/charity/burundi-education-foundation/widget/donationsbtn',
  'https://www.gofundme.com/static/js/embed.js',
  'https://www.gofundme.com/x/f/burundi-education-foundation',
  'https://support.gofundme.com/f/burundi-education-foundation/widget/large',
  'https://evil.test/f/burundi-education-foundation/widget/large',
  'https://gofundme.com.evil.test/f/burundi-education-foundation/widget/large',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large?sharesheet=campaign_page',
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large',
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation/widget/medium?sharesheet=campaign_page&utm_source=widget&utm_medium=embed',
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large',
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation/widget/small',
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large',
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation',
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large',
  ],
  [
    'http://www.gofundme.com/f/the-truth-runs-marathons/widget/large',
    'https://www.gofundme.com/f/the-truth-runs-marathons/widget/large',
  ],
  [
    'https://gofundme.com/f/burundi-education-foundation/widget/large',
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large',
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation/widget/small/donate',
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large',
  ],
  [
    'https://www.gofundme.com/f/burundi-education-foundation/donate?amt=50',
    'https://www.gofundme.com/f/burundi-education-foundation/widget/large',
  ],
  [
    'https://www.gofundme.com/f/..%2Fx/widget/large',
    'https://www.gofundme.com/f/..%2Fx/widget/large',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.gofundme.com/f/life-changing-treatment-for-shelbys-ms/widget/large/',
    'https://www.gofundme.com/f/life-changing-treatment-for-shelbys-ms/widget/large',
  ],
]

describe('gofundme', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(gofundme, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(gofundme.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(gofundme, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(gofundme, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(gofundme, [value, expected], true)
    })
  })
})
