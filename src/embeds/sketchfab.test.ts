import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { sketchfab } from './sketchfab.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed',
    'model',
    { id: '00b8203bcdc2464bbac4b159be66e838' },
  ],
  [
    'https://sketchfab.com/models/xvFkC5jSm9mMG8cCTLfyg1VKJB/embed',
    'model',
    { id: 'xvFkC5jSm9mMG8cCTLfyg1VKJB' },
  ],
  [
    'https://sketchfab.com/embed/00b8203bcdc2464bbac4b159be66e838',
    'model',
    { id: '00b8203bcdc2464bbac4b159be66e838' },
  ],
  [
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838',
    'model',
    { id: '00b8203bcdc2464bbac4b159be66e838' },
  ],
  [
    'https://sketchfab.com/show/00b8203bcdc2464bbac4b159be66e838',
    'model',
    { id: '00b8203bcdc2464bbac4b159be66e838' },
  ],
  [
    'https://sketchfab.com/3d-models/borodyanka-ukraine-war-banksy-00b8203bcdc2464bbac4b159be66e838',
    'model',
    { slug: 'borodyanka-ukraine-war-banksy', id: '00b8203bcdc2464bbac4b159be66e838' },
  ],
  [
    'https://sketchfab.com/3d-models/usaf10meterorionengine4zip-xvFkC5jSm9mMG8cCTLfyg1VKJB',
    'model',
    { slug: 'usaf10meterorionengine4zip', id: 'xvFkC5jSm9mMG8cCTLfyg1VKJB' },
  ],
  ['https://sketchfab.com/models/popular', 'model', { id: 'popular' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed',
    'model',
    { id: '00b8203bcdc2464bbac4b159be66e838' },
  ],
  [
    'https://sketchfab.com/MODELS/00b8203bcdc2464bbac4b159be66e838/EMBED',
    'model',
    { id: '00b8203bcdc2464bbac4b159be66e838' },
  ],
  [
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed/',
    'model',
    { id: '00b8203bcdc2464bbac4b159be66e838' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://sketchfab.com/models/00b8203b-cdc2-464b-bac4-b159be66e838/embed',
  'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/comments',
  'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838%2F..%2Fcomments/embed',
  'https://sketchfab.com/models/..%2F00b8203bcdc2464bbac4b159be66e838/embed',
  'https://sketchfab.com/3d-models/popular',
  'https://sketchfab.com/3d-models/borodyanka-ukraine-war-banksy-00b8203bcdc2464bbac4b159be66e%2F',
  'https://evil.test/models/00b8203bcdc2464bbac4b159be66e838/embed',
  'https://sketchfab.com.evil.test/models/00b8203bcdc2464bbac4b159be66e838/embed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed?autostart=1&annotation=1',
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed?annotation=1',
  ],
  [
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed?ui_theme=dark&dnt=1',
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed',
  ],
  [
    'http://sketchfab.com/embed/00b8203bcdc2464bbac4b159be66e838',
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed',
  ],
  [
    'https://sketchfab.com/show/00b8203bcdc2464bbac4b159be66e838',
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed',
  ],
  [
    'https://sketchfab.com/3d-models/usaf10meterorionengine4zip-xvFkC5jSm9mMG8cCTLfyg1VKJB',
    'https://sketchfab.com/models/xvFkC5jSm9mMG8cCTLfyg1VKJB/embed',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.sketchfab.com/Models/00b8203bcdc2464bbac4b159be66e838/',
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed',
  ],
]

describe('sketchfab', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(sketchfab, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(sketchfab.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(sketchfab, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(sketchfab, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(sketchfab, [value, expected], true)
    })
  })
})
