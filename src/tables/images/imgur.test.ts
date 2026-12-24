import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, ImageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { imgur } from './imgur.js'

const imageCases: Array<ImageCase> = [
  ['https://i.imgur.com/iUq9luK.jpg', 'image', { scheme: 'https', id: 'iUq9luK' }],
  [
    'https://i.imgur.com/iUq9luK.gif',
    'image',
    { scheme: 'https', id: 'iUq9luK', extension: 'gif' },
  ],
]

const refusedImageValues: Array<string> = [
  'https://i.imgur.com/iUq9luK.mp4',
  'https://i.imgur.com/iUq9luK.gifv',
  'https://imgur.com/iUq9luK',
]

const imageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://i.imgur.com/iUq9luK.png', 'https://i.imgur.com/iUq9luK.jpg'],
]

describe('imgur', () => {
  it.each(imageCases)('should read %s as the %s image', (value, key, params) => {
    expectRead(imgur, [value, key, params], false)
  })

  it.each(refusedImageValues)('should return undefined for %s', (value) => {
    expect(imgur.readUrl(value)).toBeUndefined()
  })

  it.each(imageMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(imgur, [value, expected], false)
  })

  it('should build the file of an image', () => {
    const values = { id: 'iUq9luK' }
    const expected = 'https://i.imgur.com/iUq9luK.jpg'

    expect(imgur.buildUrl('image', values)).toBe(expected)
  })
})
