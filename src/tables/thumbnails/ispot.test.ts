import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ispot } from './ispot.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://images-cdn.ispot.tv/ad/IoLU/default-large.jpg',
    'spot',
    { scheme: 'https', id: 'IoLU' },
  ],
]

const refusedThumbnailValues: Array<string> = ['https://www.ispot.tv/share/IoLU']

describe('ispot', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(ispot, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(ispot.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a spot', () => {
    const values = { id: 'IoLU' }
    const expected = 'https://images-cdn.ispot.tv/ad/IoLU/default-large.jpg'

    expect(ispot.buildUrl('spot', values)).toBe(expected)
  })
})
