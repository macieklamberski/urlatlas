import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { thinglink } from './thinglink.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.thinglink.com/card/853609259307368449', 'scene', { sceneId: '853609259307368449' }],
  [
    'https://www.thinglink.com/mediacard/794327401873014786',
    'scene',
    { scheme: 'https', host: 'www.thinglink.com', sceneId: '794327401873014786' },
  ],
  [
    'https://thinglink.com/card/853609259307368449',
    'scene',
    { scheme: 'https', host: 'thinglink.com', sceneId: '853609259307368449' },
  ],
  [
    'https://thinglink.com/mediacard/794327401873014786',
    'scene',
    { scheme: 'https', host: 'thinglink.com', sceneId: '794327401873014786' },
  ],
  [
    'https://thinglink.com/videocard/1349876451188408322',
    'scene',
    { scheme: 'https', host: 'thinglink.com', sceneId: '1349876451188408322' },
  ],
  [
    'https://thinglink.com/view/scene/1681632338456346625',
    'scene',
    { scheme: 'https', host: 'thinglink.com', sceneId: '1681632338456346625' },
  ],
  [
    'https://thinglink.com/view/scene/1681632338456346625/accessibility',
    'scene',
    { scheme: 'https', host: 'thinglink.com', sceneId: '1681632338456346625' },
  ],
  [
    'https://thinglink.com/scene/1681632338456346625',
    'scene',
    { scheme: 'https', host: 'thinglink.com', sceneId: '1681632338456346625' },
  ],
  [
    'https://thinglink.com/video/1681632338456346625',
    'scene',
    { scheme: 'https', host: 'thinglink.com', sceneId: '1681632338456346625' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.thinglink.com/CARD/1681632338456346625',
    'scene',
    { sceneId: '1681632338456346625' },
  ],
  [
    'https://www.thinglink.com/card/1681632338456346625/',
    'scene',
    { sceneId: '1681632338456346625' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.thinglink.com/pricing',
  'https://www.thinglink.com/card',
  'https://www.thinglink.com/view/other/853609259307368449',
  'https://cdn.thinglink.me/api/image/1023339413708472321/1024/10/scaletowidth',
  'https://evil.test/card/853609259307368449',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.thinglink.com/card/853609259307368449',
    'https://www.thinglink.com/card/853609259307368449',
  ],
  [
    'https://thinglink.com/mediacard/794327401873014786?autoplay=1',
    'https://www.thinglink.com/card/794327401873014786',
  ],
  [
    'https://thinglink.com/card/853609259307368449#?secret=a1b2c3d4e5',
    'https://www.thinglink.com/card/853609259307368449',
  ],
  [
    'https://thinglink.com/view/scene/1681632338456346625/accessibility',
    'https://www.thinglink.com/card/1681632338456346625',
  ],
  [
    'http://thinglink.com/scene/1681632338456346625',
    'https://www.thinglink.com/card/1681632338456346625',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.thinglink.com/card/853609259307368449',
    'https://www.thinglink.com/scene/853609259307368449',
  ],
]

describe('thinglink', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(thinglink, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(thinglink.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(thinglink, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(thinglink.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(thinglink, [value, key, params], true)
    })
  })
})
