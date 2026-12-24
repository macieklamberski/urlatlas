import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { googlebooks } from './googlebooks.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://books.google.com/books/content?id=Fp1ct-bKYdcC&printsec=frontcover&img=1&zoom=1',
    'volume',
    { scheme: 'https', id: 'Fp1ct-bKYdcC' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://books.google.com/books?id=Fp1ct-bKYdcC&printsec=frontcover',
]

describe('googlebooks', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(googlebooks, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(googlebooks.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a volume', () => {
    const values = { id: 'Fp1ct-bKYdcC' }
    const expected =
      'https://books.google.com/books/content?id=Fp1ct-bKYdcC&printsec=frontcover&img=1&zoom=1'

    expect(googlebooks.buildUrl('volume', values)).toBe(expected)
  })
})
