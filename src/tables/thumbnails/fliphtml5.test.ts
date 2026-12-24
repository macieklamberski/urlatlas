import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { fliphtml5 } from './fliphtml5.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://online.fliphtml5.com/mzsro/jvuq/files/shot.jpg',
    'book',
    { scheme: 'https', account: 'mzsro', book: 'jvuq' },
  ],
]

const refusedThumbnailValues: Array<string> = ['https://online.fliphtml5.com/mzsro/jvuq/index.html']

describe('fliphtml5', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(fliphtml5, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(fliphtml5.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a book', () => {
    const values = {
      account: 'mzsro',
      book: 'jvuq',
    }
    const expected = 'https://online.fliphtml5.com/mzsro/jvuq/files/shot.jpg'

    expect(fliphtml5.buildUrl('book', values)).toBe(expected)
  })
})
