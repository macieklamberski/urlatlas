import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { asciinema } from './asciinema.js'

const thumbnailCases: Array<ThumbnailCase> = [
  ['https://asciinema.org/a/14.svg', 'recording', { scheme: 'https', id: '14' }],
]

const refusedThumbnailValues: Array<string> = ['https://asciinema.org/a/14/iframe']

describe('asciinema', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(asciinema, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(asciinema.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a recording', () => {
    const values = { id: '14' }
    const expected = 'https://asciinema.org/a/14.svg'

    expect(asciinema.buildUrl('recording', values)).toBe(expected)
  })
})
