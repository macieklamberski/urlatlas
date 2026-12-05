import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { subsplash } from './subsplash.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://subsplash.com/u/cbcponca/media/embed/d/zrgcjnm',
    'media',
    { org: 'cbcponca', code: 'zrgcjnm' },
  ],
  [
    'https://subsplash.com/u/cbcponca/media/embed/d/zrgcjnm?t=120',
    'media',
    { org: 'cbcponca', code: 'zrgcjnm', t: '120' },
  ],
  [
    'https://subsplash.com/u/-677XD4/media/embed/d/9XVBXMG',
    'media',
    { org: '-677XD4', code: '9XVBXMG' },
  ],
  [
    'https://subsplash.com/u/cbcponca/media/d/zrgcjnm',
    'media',
    { org: 'cbcponca', code: 'zrgcjnm' },
  ],
  [
    'https://subsplash.com/u/cbcponca/media/d/zrgcjnm-add-to-your-godliness-brotherly-kindness-love-for-the-brethren',
    'media',
    {
      org: 'cbcponca',
      code: 'zrgcjnm',
      slug: 'add-to-your-godliness-brotherly-kindness-love-for-the-brethren',
    },
  ],
  ['https://subsplash.com/+754a/embed/mi/+r58c2x5', 'media', { app: '+754a', item: '+r58c2x5' }],
  [
    'https://subsplash.com/+754a/lb/mi/+r58c2x5?autoplay=true',
    'media',
    { app: '+754a', item: '+r58c2x5' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://subsplash.com/u/cbcponca/media/embed/d/zrgcjnm/',
    'media',
    { org: 'cbcponca', code: 'zrgcjnm' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://subsplash.com/x/u/cbcponca/media/embed/d/zrgcjnm',
  'https://subsplash.com/u/cbcponca/media/embed/d/zrgcjnm/extra',
  'https://subsplash.com/u/cbcponca/x/embed/d/zrgcjnm',
  'https://subsplash.com/u/cbcponca/media/embed/x/zrgcjnm',
  'https://subsplash.com/u/cbcponca/give?embed=true',
  'https://subsplash.com/754a/embed/mi/+r58c2x5?audio',
  'https://subsplash.com/+754a/embed/x/+r58c2x5?audio',
  'https://cdn.subsplash.com/audios/BNBD8V/2dc8100c-528c-4108-97b0-7959cd2e2da9/audio.mp3',
  'https://evil.test/u/cbcponca/media/embed/d/zrgcjnm',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://subsplash.com/u/pastorallenjackson/media/embed/d/67wnjbx?info=0&logoWatermark=0&shareable=0',
    'https://subsplash.com/u/pastorallenjackson/media/embed/d/67wnjbx',
  ],
  [
    'https://subsplash.com/u/cbcponca/media/embed/d/zrgcjnm?t=120&utm_source=feed',
    'https://subsplash.com/u/cbcponca/media/embed/d/zrgcjnm?t=120',
  ],
  [
    'https://subsplash.com/u/cbcponca/media/d/zrgcjnm-add-to-your-godliness-brotherly-kindness-love-for-the-brethren',
    'https://subsplash.com/u/cbcponca/media/embed/d/zrgcjnm',
  ],
  [
    'https://subsplash.com/+754a/embed/mi/+r58c2x5?audio&info&embeddable&shareable&logo_watermark',
    'https://subsplash.com/+754a/embed/mi/+r58c2x5',
  ],
  [
    'https://subsplash.com/+754a/lb/mi/+r58c2x5?autoplay=true',
    'https://subsplash.com/+754a/embed/mi/+r58c2x5',
  ],
]

describe('subsplash', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(subsplash, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(subsplash.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(subsplash, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(subsplash, [value, key, params], true)
    })
  })
})
