import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { datawrapper } from './datawrapper.js'

const thumbnailCases: Array<ThumbnailCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y/full.png', 'chart', { scheme: 'https', id: '8sk4Y' }],
]

const refusedThumbnailValues: Array<string> = ['https://datawrapper.dwcdn.net/8sk4Y/']

describe('datawrapper', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(datawrapper, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(datawrapper.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a chart', () => {
    const values = { id: '8sk4Y' }
    const expected = 'https://datawrapper.dwcdn.net/8sk4Y/full.png'

    expect(datawrapper.buildUrl('chart', values)).toBe(expected)
  })
})
