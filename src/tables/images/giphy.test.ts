import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, ImageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { giphy } from './giphy.js'

const imageCases: Array<ImageCase> = [
  [
    'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'gif',
    { scheme: 'https', id: '3o7TKMt1VVNkHV2PaE' },
  ],
  [
    'https://media4.giphy.com/media/3o7TKSjRrfIPjeiVyM/giphy.gif',
    'gif',
    { scheme: 'https', media: 'media4', id: '3o7TKSjRrfIPjeiVyM' },
  ],
  [
    'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjEx/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'gif',
    { scheme: 'https', media: 'media0', cid: 'Y2lkPTc5MGI3NjEx', id: '3o7TKMt1VVNkHV2PaE' },
  ],
  [
    'https://i.giphy.com/3o7TKMt1VVNkHV2PaE.gif',
    'gif',
    { scheme: 'https', id: '3o7TKMt1VVNkHV2PaE' },
  ],
]

const refusedImageValues: Array<string> = [
  'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.mp4',
  'https://giphy.com/gifs/3o7TKMt1VVNkHV2PaE',
  'https://media.giphy.com/media/3o7TKMt1-VVNk/giphy.gif',
]

const imageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://i.giphy.com/3o7TKMt1VVNkHV2PaE.gif',
    'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif',
  ],
]

describe('giphy', () => {
  it.each(imageCases)('should read %s as the %s image', (value, key, params) => {
    expectRead(giphy, [value, key, params], false)
  })

  it.each(refusedImageValues)('should return undefined for %s', (value) => {
    expect(giphy.readUrl(value)).toBeUndefined()
  })

  it.each(imageMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(giphy, [value, expected], false)
  })

  it('should build the file of a GIF', () => {
    const values = { id: '3o7TKMt1VVNkHV2PaE' }
    const expected = 'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif'

    expect(giphy.buildUrl('gif', values)).toBe(expected)
  })
})
