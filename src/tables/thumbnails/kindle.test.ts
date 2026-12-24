import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { kindle } from './kindle.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://m.media-amazon.com/images/P/B08DGQCKF3.01._SCLZZZZZZZ_.jpg',
    'book',
    { scheme: 'https', asin: 'B08DGQCKF3' },
  ],
]

const refusedThumbnailValues: Array<string> = ['https://read.amazon.com/kp/card?asin=B08DGQCKF3']

describe('kindle', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(kindle, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(kindle.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a book', () => {
    const values = { asin: 'B08DGQCKF3' }
    const expected = 'https://m.media-amazon.com/images/P/B08DGQCKF3.01._SCLZZZZZZZ_.jpg'

    expect(kindle.buildUrl('book', values)).toBe(expected)
  })
})
