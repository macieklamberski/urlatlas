import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { scratch } from './scratch.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://cdn2.scratch.mit.edu/get_image/project/10107550_480x360.png',
    'project',
    { scheme: 'https', id: '10107550' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://cdn2.scratch.mit.edu/get_image/user/10107550_60x60.png',
]

describe('scratch', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(scratch, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(scratch.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a project', () => {
    const values = { id: '10107550' }
    const expected = 'https://cdn2.scratch.mit.edu/get_image/project/10107550_480x360.png'

    expect(scratch.buildUrl('project', values)).toBe(expected)
  })
})
