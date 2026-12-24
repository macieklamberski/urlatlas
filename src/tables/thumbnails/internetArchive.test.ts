import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { internetArchive } from './internetArchive.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://archive.org/services/img/markofzorro-1920',
    'item',
    { scheme: 'https', id: 'markofzorro-1920' },
  ],
]

const refusedThumbnailValues: Array<string> = ['https://archive.org/embed/markofzorro-1920']

describe('internetArchive', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(internetArchive, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(internetArchive.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of an item', () => {
    const values = { id: 'markofzorro-1920' }
    const expected = 'https://archive.org/services/img/markofzorro-1920'

    expect(internetArchive.buildUrl('item', values)).toBe(expected)
  })
})
