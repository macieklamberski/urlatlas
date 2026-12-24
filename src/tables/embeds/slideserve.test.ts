import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { slideserve } from './slideserve.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.slideserve.com/embed/11734358', 'deck', { id: '11734358' }],
  ['https://www.slideserve.com/embed/11734358/extra', 'deck', { id: '11734358' }],
  ['https://www.slideserve.com/embed/11734358/extra/more', 'deck', { id: '11734358' }],
  [
    'https://www.slideserve.com/player.swf?moviePath=http://www.slideserve.com/video/12675.swf',
    'deck',
    { id: '12675' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://slideserve.com/embed/11734358', 'deck', { id: '11734358' }],
  ['https://www.slideserve.com/EMBED/11734358', 'deck', { id: '11734358' }],
  ['https://www.slideserve.com/embed/11734358/', 'deck', { id: '11734358' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.slideserve.com/embed',
  'https://www.slideserve.com/x/embed/11734358',
  'https://cdn6.slideserve.com/embed/11734358',
  'https://www.slideserve.com/NubiaGroup/beauty-of-lake-tekapo-new-zealand-powerpoint-ppt-presentation',
  'https://www.slideserve.com/player.swf',
  'https://www.slideserve.com/x.swf?moviePath=http://www.slideserve.com/video/12675.swf',
  'https://www.slideserve.com/player.swf?moviePath=http://evil.test/video/12675.swf',
  'https://evil.test/embed/11734358',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.slideserve.com/embed/11734358?utm_source=feed',
    'https://www.slideserve.com/embed/11734358',
  ],
  ['https://www.slideserve.com/embed/11734358/extra', 'https://www.slideserve.com/embed/11734358'],
  [
    'https://www.slideserve.com/embed/11734358/extra/more',
    'https://www.slideserve.com/embed/11734358',
  ],
  [
    'http://www.slideserve.com/player.swf?moviePath=http://www.slideserve.com/video/12675.swf',
    'https://www.slideserve.com/embed/12675',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://slideserve.com/EMBED/11734358/', 'https://www.slideserve.com/embed/11734358'],
]

describe('slideserve', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(slideserve, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(slideserve.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(slideserve, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(slideserve, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(slideserve, [value, expected], true)
    })
  })
})
