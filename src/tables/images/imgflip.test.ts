import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, ImageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { imgflip } from './imgflip.js'

const imageCases: Array<ImageCase> = [
  ['https://i.imgflip.com/5ns8ip.gif', 'gif', { scheme: 'https', id: '5ns8ip' }],
  ['https://i.imgflip.com/1qgb5c.jpg', 'image', { scheme: 'https', id: '1qgb5c' }],
  ['https://imgflip.com/i/1qgb5c', 'image', { scheme: 'https', id: '1qgb5c' }],
]

const refusedImageValues: Array<string> = [
  'https://i.imgflip.com/1qgb5c.png',
  'https://imgflip.com/i/1qgb5c/extra',
  'https://imgflip.com/gif/5ns8ip',
]

const imageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://imgflip.com/i/1qgb5c', 'https://i.imgflip.com/1qgb5c.jpg'],
]

describe('imgflip', () => {
  it.each(imageCases)('should read %s as the %s image', (value, key, params) => {
    expectRead(imgflip, [value, key, params], false)
  })

  it.each(refusedImageValues)('should return undefined for %s', (value) => {
    expect(imgflip.readUrl(value)).toBeUndefined()
  })

  it.each(imageMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(imgflip, [value, expected], false)
  })

  it('should build the file of a GIF', () => {
    const values = { id: '5ns8ip' }
    const expected = 'https://i.imgflip.com/5ns8ip.gif'

    expect(imgflip.buildUrl('gif', values)).toBe(expected)
  })
})
