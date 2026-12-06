import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { odysee } from './odysee.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://odysee.com/$/embed/@corbettreport:0/webb-repersoning:7',
    'video',
    { channel: '@corbettreport:0', claim: 'webb-repersoning:7' },
  ],
  [
    'https://odysee.com/$/embed/@corbettreport/webb-repersoning',
    'video',
    { channel: '@corbettreport', claim: 'webb-repersoning' },
  ],
  [
    'https://odysee.com/$/embed/@Impfschaden.info:0/spirit-of-health-2015-impfen,-ja-oder:0',
    'video',
    { channel: '@Impfschaden.info:0', claim: 'spirit-of-health-2015-impfen,-ja-oder:0' },
  ],
  [
    'https://odysee.com/$/embed/webb-repersoning:7',
    'video',
    { name: 'webb-repersoning', claimId: '7' },
  ],
  ['https://odysee.com/$/embed/webb-repersoning', 'video', { claim: 'webb-repersoning' }],
  ['https://odysee.com/$/embed/@corbettreport', 'video', { claim: '@corbettreport' }],
  [
    'https://odysee.com/$/embed/webb-repersoning/7',
    'video',
    { host: 'odysee.com', name: 'webb-repersoning', claimId: '7', scheme: 'https' },
  ],
  [
    'https://lbry.tv/$/embed/webb-repersoning/7',
    'video',
    { host: 'lbry.tv', name: 'webb-repersoning', claimId: '7', scheme: 'https' },
  ],
  [
    'https://open.lbry.com/$/embed/webb-repersoning/7',
    'video',
    { host: 'open.lbry.com', name: 'webb-repersoning', claimId: '7', scheme: 'https' },
  ],
  [
    'https://lbry.tv/$/embed/@corbettreport:0/webb-repersoning:7',
    'video',
    { host: 'lbry.tv', channel: '@corbettreport:0', claim: 'webb-repersoning:7', scheme: 'https' },
  ],
  [
    'https://open.lbry.com/$/embed/webb-repersoning',
    'video',
    { host: 'open.lbry.com', claim: 'webb-repersoning', scheme: 'https' },
  ],
  ['https://odysee.com/$/embed/webb%20talk:7', 'video', { name: 'webb talk', claimId: '7' }],
  [
    'https://odysee.com/$/embed/@OsasunaLibertad:9%2FComo-Proteger-a-los-Menores:9',
    'video',
    {
      host: 'odysee.com',
      channel: '@OsasunaLibertad:9',
      claim: 'Como-Proteger-a-los-Menores:9',
      scheme: 'https',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.odysee.com/$/embed/webb-repersoning:7',
    'video',
    { name: 'webb-repersoning', claimId: '7' },
  ],
  [
    'https://odysee.com/$/embed/webb-repersoning:7/',
    'video',
    { name: 'webb-repersoning', claimId: '7' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://odysee.com/$/embed/corbettreport:0/webb-repersoning:7',
  'https://odysee.com/$/embed/@corbettreport:0/webb-repersoning:zz',
  'https://odysee.com/$/embed/@corbettreport:0/webb-repersoning:7/extra:1',
  'https://odysee.com/$/download/vinnie-paz-on-the-rockefellers/7',
  'https://odysee.com/x/embed/webb-repersoning:7',
  'https://odysee.com/webb-repersoning:7',
  'https://odysee.com/$/signin',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://odysee.com/$/embed/@AldebaranVideo:b/Jorge-Katar-Race-and-Reason:f?r=3C8TK1mXmpDyhxa88xE22aLhsdpQwK49',
    'https://odysee.com/$/embed/@AldebaranVideo:b/Jorge-Katar-Race-and-Reason:f',
  ],
  [
    'https://odysee.com/$/embed/webb-repersoning/7?sunset=lbrytv',
    'https://odysee.com/$/embed/webb-repersoning:7',
  ],
  ['https://lbry.tv/$/embed/webb-repersoning/7', 'https://odysee.com/$/embed/webb-repersoning:7'],
  [
    'https://open.lbry.com/$/embed/webb-repersoning/7',
    'https://odysee.com/$/embed/webb-repersoning:7',
  ],
  [
    'https://lbry.tv/$/embed/@corbettreport:0/webb-repersoning:7',
    'https://odysee.com/$/embed/@corbettreport:0/webb-repersoning:7',
  ],
  ['https://open.lbry.com/$/embed/webb-repersoning', 'https://odysee.com/$/embed/webb-repersoning'],
  ['https://lbry.tv/$/embed/webb-repersoning:7', 'https://odysee.com/$/embed/webb-repersoning:7'],
  ['https://odysee.com/$/embed/@corbettreport', 'https://odysee.com/$/embed/@corbettreport'],
  [
    'https://odysee.com/%24/embed/%40OsasunaLibertad%3A9%2FComo-Proteger-a-los-Menores%3A9?r=8rkFbaDF7G7TfiGmu6r8gNe9ShX86rJ8&autoplay=true',
    'https://odysee.com/$/embed/@OsasunaLibertad:9/Como-Proteger-a-los-Menores:9',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.odysee.com/$/embed/webb-repersoning:7',
    'https://odysee.com/$/embed/webb-repersoning:7',
  ],
  [
    'https://odysee.com/$/embed/webb-repersoning:7/',
    'https://odysee.com/$/embed/webb-repersoning:7',
  ],
]

describe('odysee', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(odysee, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(odysee.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(odysee, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(odysee, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(odysee, [value, expected], true)
    })
  })
})
