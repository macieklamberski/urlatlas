import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { jwplayer } from './jwplayer.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://cdn.jwplayer.com/v2/media/pMReMeXT/poster.jpg',
    'media',
    { scheme: 'https', mediaId: 'pMReMeXT' },
  ],
]

const refusedThumbnailValues: Array<string> = ['https://cdn.jwplayer.com/v2/media/pMReMeXT']

describe('jwplayer', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(jwplayer, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(jwplayer.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a media', () => {
    const values = { mediaId: 'pMReMeXT' }
    const expected = 'https://cdn.jwplayer.com/v2/media/pMReMeXT/poster.jpg'

    expect(jwplayer.buildUrl('media', values)).toBe(expected)
  })
})
