import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { omnystudio } from './omnystudio.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville/image.jpg',
    'clip',
    {
      scheme: 'https',
      show: 'cjad-800',
      clip: 'mulcair-what-was-going-on-with-bernard-drainville',
    },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville/embed',
]

describe('omnystudio', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(omnystudio, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(omnystudio.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a clip', () => {
    const values = {
      show: 'cjad-800',
      clip: 'mulcair-what-was-going-on-with-bernard-drainville',
    }
    const expected =
      'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville/image.jpg'

    expect(omnystudio.buildUrl('clip', values)).toBe(expected)
  })
})
