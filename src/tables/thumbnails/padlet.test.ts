import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { padlet } from './padlet.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://padlet.net/social-previews/board/5r949isxqdhfcca7/opengraph.jpg',
    'board',
    { scheme: 'https', boardId: '5r949isxqdhfcca7' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://padlet.net/social-previews/user/5r949isxqdhfcca7/opengraph.jpg',
]

describe('padlet', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(padlet, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(padlet.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a board', () => {
    const values = { boardId: '5r949isxqdhfcca7' }
    const expected = 'https://padlet.net/social-previews/board/5r949isxqdhfcca7/opengraph.jpg'

    expect(padlet.buildUrl('board', values)).toBe(expected)
  })
})
