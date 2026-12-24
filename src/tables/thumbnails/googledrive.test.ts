import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { googledrive } from './googledrive.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://drive.google.com/thumbnail?id=1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r&sz=w640',
    'file',
    { scheme: 'https', id: '1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://drive.google.com/file/d/1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r/view',
]

describe('googledrive', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(googledrive, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(googledrive.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a file', () => {
    const values = { id: '1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r' }
    const expected =
      'https://drive.google.com/thumbnail?id=1y5iOrW7Epj-cNdscnRAVDzUCKaMjjo6r&sz=w640'

    expect(googledrive.buildUrl('file', values)).toBe(expected)
  })
})
