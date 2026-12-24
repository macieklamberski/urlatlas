import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { matterport } from './matterport.js'

const embedCases: Array<EmbedCase> = [
  ['https://my.matterport.com/show/?m=BcjnMUreh6A', 'model', { id: 'BcjnMUreh6A' }],
  ['https://my.matterport.com/show/?m=m3tgB1ogWSE', 'model', { id: 'm3tgB1ogWSE' }],
  [
    'https://my.matterport.com/show/?m=BcjnMUreh6A&ss=29&sr=-.05,1.5',
    'model',
    { id: 'BcjnMUreh6A', ss: '29', sr: '-.05,1.5' },
  ],
  [
    'https://my.matterport.com/show/?m=BcjnMUreh6A&lang=es',
    'model',
    { id: 'BcjnMUreh6A', lang: 'es' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://my.matterport.com/show?m=BcjnMUreh6A', 'model', { id: 'BcjnMUreh6A' }],
]

const refusedEmbedValues: Array<string> = [
  'https://my.matterport.com/show/',
  'https://my.matterport.com/SHOW/?m=BcjnMUreh6A',
  'https://my.matterport.com/embed/show/?m=BcjnMUreh6A',
  'https://my.matterport.com/show/embed/?m=BcjnMUreh6A',
  'https://my.matterport.com/api/v2/player/models/BcjnMUreh6A/thumb/',
  'https://mpembed.com/',
  'https://evil.test/show/?m=BcjnMUreh6A',
  'https://my.matterport.com.evil.test/show/?m=BcjnMUreh6A',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://mpembed.com/show/?m=qcVx8DGyohm&play=1&mpu=201&minimap=1',
    'https://my.matterport.com/show/?m=qcVx8DGyohm',
  ],
  [
    'https://my.matterport.com/show/?m=BcjnMUreh6A&play=1&qs=1&brand=0&ss=29&sr=-.05,1.5&utm_source=feed',
    'https://my.matterport.com/show/?m=BcjnMUreh6A&sr=-.05,1.5&ss=29',
  ],
  ['http://my.matterport.com/show/?m=BcjnMUreh6A', 'https://my.matterport.com/show/?m=BcjnMUreh6A'],
  [
    'https://my.matterport.com/show/?m=BCJNMUREH6A',
    'https://my.matterport.com/show/?m=BCJNMUREH6A',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://my.matterport.com/show?m=BcjnMUreh6A&play=1',
    'https://my.matterport.com/show/?m=BcjnMUreh6A',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://my.matterport.com/show/?m=m3tgB1ogWSE&play=1',
    'https://my.matterport.com/show/?m=m3tgB1ogWSE',
  ],
]

describe('matterport', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(matterport, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(matterport.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(matterport, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(matterport.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(matterport, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(matterport, [value, expected], true)
    })
  })
})
