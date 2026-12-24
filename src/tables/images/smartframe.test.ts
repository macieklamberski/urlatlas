import { describe, expect, it } from 'bun:test'
import type { ImageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { smartframe } from './smartframe.js'

const imageCases: Array<ImageCase> = [
  [
    'https://thumbs.smartframe.io/b0c95bc04383cef69c6b47df872135cf/WmOB5Q62rQfk.webp',
    'image',
    { scheme: 'https', customerId: 'b0c95bc04383cef69c6b47df872135cf', imageId: 'WmOB5Q62rQfk' },
  ],
]

const refusedImageValues: Array<string> = [
  'https://thumbs.smartframe.io/b0c95bc04383cef69c6b47df872135cf/WmOB5Q62rQfk.jpg',
  'https://thumbs.smartframe.io/WmOB5Q62rQfk.webp',
]

describe('smartframe', () => {
  it.each(imageCases)('should read %s as the %s image', (value, key, params) => {
    expectRead(smartframe, [value, key, params], false)
  })

  it.each(refusedImageValues)('should return undefined for %s', (value) => {
    expect(smartframe.readUrl(value)).toBeUndefined()
  })

  it('should build the webp of a picture', () => {
    const values = {
      customerId: 'b0c95bc04383cef69c6b47df872135cf',
      imageId: 'WmOB5Q62rQfk',
    }
    const expected =
      'https://thumbs.smartframe.io/b0c95bc04383cef69c6b47df872135cf/WmOB5Q62rQfk.webp'

    expect(smartframe.buildUrl('image', values)).toBe(expected)
  })
})
