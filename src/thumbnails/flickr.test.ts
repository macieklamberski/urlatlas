import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { flickr } from './flickr.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://live.staticflickr.com/0/54518210014_0483ce805f_b.jpg',
    'photo',
    { photoId: '54518210014', secret: '0483ce805f' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://live.staticflickr.com/65535/54518210014_0483ce805f_b.jpg',
  'https://live.staticflickr.com/0/54518210014_0483ce805f_o.jpg',
]

describe('flickr', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(flickr, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(flickr.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a photo', () => {
    const values = {
      photoId: '54518210014',
      secret: '0483ce805f',
    }
    const expected = 'https://live.staticflickr.com/0/54518210014_0483ce805f_b.jpg'

    expect(flickr.buildUrl('photo', values)).toBe(expected)
  })
})
