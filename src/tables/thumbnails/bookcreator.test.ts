import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bookcreator } from './bookcreator.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://assets.api.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/books/JbtbBrj2S9O3iGlDIsSzrg/cover/share',
    'book',
    { scheme: 'https', userId: 'i7TKTVIHuTh4CBMseB6llwnuFI63', bookId: 'JbtbBrj2S9O3iGlDIsSzrg' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg',
]

describe('bookcreator', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(bookcreator, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(bookcreator.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a book', () => {
    const values = {
      userId: 'i7TKTVIHuTh4CBMseB6llwnuFI63',
      bookId: 'JbtbBrj2S9O3iGlDIsSzrg',
    }
    const expected =
      'https://assets.api.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/books/JbtbBrj2S9O3iGlDIsSzrg/cover/share'

    expect(bookcreator.buildUrl('book', values)).toBe(expected)
  })
})
