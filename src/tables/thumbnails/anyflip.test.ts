import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { anyflip } from './anyflip.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://online.anyflip.com/zruyy/qaan/files/shot.jpg',
    'book',
    { scheme: 'https', user: 'zruyy', book: 'qaan' },
  ],
]

const refusedThumbnailValues: Array<string> = ['https://online.anyflip.com/zruyy/qaan/index.html']

describe('anyflip', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(anyflip, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(anyflip.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a book', () => {
    const values = {
      user: 'zruyy',
      book: 'qaan',
    }
    const expected = 'https://online.anyflip.com/zruyy/qaan/files/shot.jpg'

    expect(anyflip.buildUrl('book', values)).toBe(expected)
  })
})
