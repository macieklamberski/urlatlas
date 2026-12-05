import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { thinglink } from './thinglink.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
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

const refusedPlayerValues: Array<string> = [
  'https://www.thinglink.com/pricing',
  'https://www.thinglink.com/card',
  'https://www.thinglink.com/view/other/853609259307368449',
  'https://cdn.thinglink.me/api/image/1023339413708472321/1024/10/scaletowidth',
  'https://evil.test/card/853609259307368449',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

describe('thinglink', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(thinglink, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(thinglink.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(thinglink, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(thinglink, [value, key, params], true)
    })
  })
})
