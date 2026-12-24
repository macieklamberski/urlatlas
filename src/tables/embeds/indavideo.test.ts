import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { indavideo } from './indavideo.js'

const embedCases: Array<EmbedCase> = [
  ['https://indavideo.hu/player/video/c75c95c854', 'video', { id: 'c75c95c854' }],
  [
    'https://embed.indavideo.hu/player/video/3ddcb61602',
    'video',
    { scheme: 'https', host: 'embed.indavideo.hu', id: '3ddcb61602' },
  ],
  [
    'https://indavideo.hu/video/835f3e91e5',
    'video',
    { scheme: 'https', host: 'indavideo.hu', id: '835f3e91e5' },
  ],
  ['http://files.indavideo.hu/player/vc_o.swf?vID=06aceb75c8', 'video', { id: '06aceb75c8' }],
  ['http://files.indavideo.hu/player/gup.swf?vID=06aceb75c8', 'video', { id: '06aceb75c8' }],
  ['http://assets.indavideo.hu/swf/player.swf?vID=06aceb75c8', 'video', { id: '06aceb75c8' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://indavideo.hu/player/video/835f3e91e5/', 'video', { id: '835f3e91e5' }],
  [
    'https://embed.indavideo.hu/player/video/835f3e91e5/',
    'video',
    { scheme: 'https', host: 'embed.indavideo.hu', id: '835f3e91e5' },
  ],
  ['https://www.indavideo.hu/player/video/c75c95c854', 'video', { id: 'c75c95c854' }],
]

const refusedEmbedValues: Array<string> = [
  'https://indavideo.hu/player/video/C75C95C854/',
  'https://indavideo.hu/player/video/..%2Fx/',
  'https://indavideo.hu/player/video/c75c95c854/extra',
  'https://indavideo.hu/player/clip/c75c95c854/',
  'https://indavideo.hu/x/player/video/c75c95c854/',
  'http://files.indavideo.hu/player/vc_o.swf?vID=06aceb75c8%2Fx',
  'http://files.indavideo.hu/player/other.swf?vID=06aceb75c8',
  'http://files.indavideo.hu/player/gup.swf?b=1009',
  'http://assets.indavideo.hu/swf/player.swf',
  'https://evil.test/player/video/835f3e91e5/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.indavideo.hu/player/video/3ddcb61602',
    'https://indavideo.hu/player/video/3ddcb61602',
  ],
  ['https://indavideo.hu/video/835f3e91e5', 'https://indavideo.hu/player/video/835f3e91e5'],
  [
    'http://files.indavideo.hu/player/vc_o.swf?vID=06aceb75c8',
    'https://indavideo.hu/player/video/06aceb75c8',
  ],
  ['http://indavideo.hu/player/video/1485aa56be', 'https://indavideo.hu/player/video/1485aa56be'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.indavideo.hu/player/video/7867c1faef/?autostart=0&vol=1&static=1',
    'https://indavideo.hu/player/video/7867c1faef',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://indavideo.hu/player/video/c75c95c854/', 'https://indavideo.hu/video/c75c95c854'],
]

describe('indavideo', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(indavideo, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(indavideo.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(indavideo, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(indavideo.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(indavideo, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(indavideo, [value, expected], true)
    })
  })
})
