import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { canalu } from './canalu.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.canal-u.tv/chaines/univ-bordeaux/embed/150235',
    'video',
    { channel: 'univ-bordeaux', id: '150235' },
  ],
  [
    'https://www.canal-u.tv/chaines/univ-bordeaux/embed/150235?t=0',
    'video',
    { channel: 'univ-bordeaux', id: '150235', t: '0' },
  ],
  ['https://www.canal-u.tv/embed/117403?t=0', 'video', { id: '117403', t: '0' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.canal-u.tv/CHAINES/univ-bordeaux/EMBED/150235',
    'video',
    { channel: 'univ-bordeaux', id: '150235' },
  ],
  [
    'https://www.canal-u.tv/chaines/univ-bordeaux/embed/150235/',
    'video',
    { channel: 'univ-bordeaux', id: '150235' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.canal-u.tv/x/chaines/ut2j/embed/170208',
  'https://www.canal-u.tv/chaines/ut2j/embed/170208/extra',
  'https://www.canal-u.tv/x/ut2j/embed/170208',
  'https://www.canal-u.tv/chaines/ut2j/x/170208',
  'https://www.canal-u.tv/x/117403',
  'https://www.canal-u.tv/embed/117403/extra',
  'https://www.canal-u.tv/chaines/univ-bordeaux/externalisation-de-l-activite-dans-l-agriculture-de-l-opportunite-migratoire',
  'https://www.canal-u.tv/video/eduscol/embed.1/ouverture_du_pnf_numerique_14_15_octobre_2015.19758',
  'https://www.canal-u.tv/media/95844/ressource/podcast',
  'https://vod.canal-u.tv/chaines/ut2j/embed/170208',
  'https://evil.test/chaines/ut2j/embed/170208?t=0',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.canal-u.tv/chaines/riate/embed/178629?t=120&utm_source=feed',
    'https://www.canal-u.tv/chaines/riate/embed/178629?t=120',
  ],
  [
    'https://www.canal-u.tv/embed/79251?width=100%&height=100%',
    'https://www.canal-u.tv/embed/79251',
  ],
  [
    'http://www.canal-u.tv/chaines/univ-bordeaux/embed/150235',
    'https://www.canal-u.tv/chaines/univ-bordeaux/embed/150235',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.canal-u.tv/CHAINES/univ-bordeaux/EMBED/150235?t=0',
    'https://www.canal-u.tv/chaines/univ-bordeaux/embed/150235?t=0',
  ],
  [
    'https://www.canal-u.tv/chaines/univ-bordeaux/embed/150235/',
    'https://www.canal-u.tv/chaines/univ-bordeaux/embed/150235',
  ],
]

describe('canalu', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(canalu, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(canalu.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(canalu, [value, expected], false)
  })

  it('should build the embed of a video in its channel', () => {
    const value = {
      channel: 'univ-bordeaux',
      id: '150235',
    }
    const expected = 'https://www.canal-u.tv/chaines/univ-bordeaux/embed/150235'

    expect(canalu.buildUrl('video', value)).toBe(expected)
  })

  it('should build the embed of a video with no channel', () => {
    const value = { id: '117403' }
    const expected = 'https://www.canal-u.tv/embed/117403'

    expect(canalu.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(canalu, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(canalu, [value, expected], true)
    })
  })
})
