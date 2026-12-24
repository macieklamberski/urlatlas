import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { sketchfab } from './sketchfab.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
  'https://sketchfab.com/models/00b8203b-cdc2-464b-bac4-b159be66e838/embed',
  'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/comments',
  'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838%2F..%2Fcomments/embed',
  'https://sketchfab.com/models/..%2F00b8203bcdc2464bbac4b159be66e838/embed',
  'https://sketchfab.com/3d-models/popular',
  'https://sketchfab.com/3d-models/borodyanka-ukraine-war-banksy-00b8203bcdc2464bbac4b159be66e%2F',
  'https://evil.test/models/00b8203bcdc2464bbac4b159be66e838/embed',
  'https://sketchfab.com.evil.test/models/00b8203bcdc2464bbac4b159be66e838/embed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.sketchfab.com/Models/00b8203bcdc2464bbac4b159be66e838/',
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838/embed',
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838',
  ],
  [
    'https://sketchfab.com/3d-models/borodyanka-ukraine-war-banksy-00b8203bcdc2464bbac4b159be66e838',
    'https://sketchfab.com/models/00b8203bcdc2464bbac4b159be66e838',
  ],
]

describe('sketchfab', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(sketchfab, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(sketchfab.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(sketchfab, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(sketchfab.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(sketchfab, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(sketchfab, [value, expected], true)
    })
  })
})
