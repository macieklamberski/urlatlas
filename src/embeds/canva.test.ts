import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { canva } from './canva.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/view?embed',
    'design',
    { designId: 'DAHLowacSd4', token: 'Iib_p9ZXNzXpiYJosyMbIw' },
  ],
  [
    'https://www.canva.com/design/DAGKSUHAmr0/-mfI7II2OqwQHyy_Gfx62w/view',
    'design',
    { designId: 'DAGKSUHAmr0', token: '-mfI7II2OqwQHyy_Gfx62w' },
  ],
  [
    'https://www.canva.com/design/DAHLowacSd4/token.with.dots/view?embed',
    'design',
    { designId: 'DAHLowacSd4', token: 'token.with.dots' },
  ],
  ['https://www.canva.com/design/DAFTQwmk-7U/view?embed', 'design', { designId: 'DAFTQwmk-7U' }],
  ['https://www.canva.com/design/DAC3_5NqG20/view', 'design', { designId: 'DAC3_5NqG20' }],
  [
    'https://www.canva.com/design/DAC3_5NqG20%2Fedit/view?embed',
    'design',
    { designId: 'DAC3_5NqG20/edit' },
  ],
  [
    'https://www.canva.com/design/DAG62mbEN8w/Qvs_ZzTGrVyXRpFtzi5plQ/watch?embed',
    'video',
    { designId: 'DAG62mbEN8w', token: 'Qvs_ZzTGrVyXRpFtzi5plQ' },
  ],
  [
    'https://www.canva.com/design/DAG62mbEN8w/Qvs_ZzTGrVyXRpFtzi5plQ/watch',
    'video',
    { designId: 'DAG62mbEN8w', token: 'Qvs_ZzTGrVyXRpFtzi5plQ' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/view?embed',
    'design',
    { designId: 'DAHLowacSd4', token: 'Iib_p9ZXNzXpiYJosyMbIw' },
  ],
  [
    'https://www.canva.com/DESIGN/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/VIEW?embed',
    'design',
    { designId: 'DAHLowacSd4', token: 'Iib_p9ZXNzXpiYJosyMbIw' },
  ],
  [
    'https://www.canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/view/',
    'design',
    { designId: 'DAHLowacSd4', token: 'Iib_p9ZXNzXpiYJosyMbIw' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/edit',
  'https://www.canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/extra/view?embed',
  'https://www.canva.com/design/DAHLowacSd4/view/comments',
  'https://www.canva.com/templates/design/DAHLowacSd4/view?embed',
  'https://www.canva.com/templates/EAFabc/view',
  'https://document-export.canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/view?embed',
  'https://evil.test/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/view?embed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/view',
    'https://www.canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/view?embed',
  ],
  [
    'https://www.canva.com/design/DAF_VGS3W3Y/EoSxKp1t6a1Sfsq9j-4_8A/view?embed&meta',
    'https://www.canva.com/design/DAF_VGS3W3Y/EoSxKp1t6a1Sfsq9j-4_8A/view?embed',
  ],
  [
    'https://www.canva.com/design/DAC3_5NqG20/view?utm_content=DAC3_5NqG20&utm_medium=embeds',
    'https://www.canva.com/design/DAC3_5NqG20/view?embed',
  ],
  [
    'https://www.canva.com/design/DAG62mbEN8w/Qvs_ZzTGrVyXRpFtzi5plQ/watch',
    'https://www.canva.com/design/DAG62mbEN8w/Qvs_ZzTGrVyXRpFtzi5plQ/watch?embed',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/VIEW',
    'https://www.canva.com/design/DAHLowacSd4/Iib_p9ZXNzXpiYJosyMbIw/view?embed',
  ],
]

describe('canva', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(canva, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(canva.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(canva, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(canva, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(canva, [value, expected], true)
    })
  })
})
