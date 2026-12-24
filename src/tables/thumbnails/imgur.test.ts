import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { imgur } from './imgur.js'

const thumbnailCases: Array<ThumbnailCase> = [
  ['https://i.imgur.com/H9vRQIrm.jpg', 'image', { scheme: 'https', id: 'H9vRQIr' }],
]

const refusedThumbnailValues: Array<string> = ['https://i.imgur.com/H9vRQIr.jpg']

describe('imgur', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(imgur, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(imgur.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of an image', () => {
    const values = { id: 'H9vRQIr' }
    const expected = 'https://i.imgur.com/H9vRQIrm.jpg'

    expect(imgur.buildUrl('image', values)).toBe(expected)
  })
})
