import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { flickr } from './flickr.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://live.staticflickr.com/0/54518210014_0483ce805f_b.jpg',
    'photo',
    { scheme: 'https', photoId: '54518210014', secret: '0483ce805f' },
  ],
  [
    'https://live.staticflickr.com/65535/54518210014_0483ce805f_z.jpg',
    'photo',
    {
      scheme: 'https',
      host: 'live.staticflickr.com',
      server: '65535',
      photoId: '54518210014',
      secret: '0483ce805f',
      size: 'z',
    },
  ],
  [
    'https://live.staticflickr.com/65535/54518210014_0483ce805f.jpg',
    'photo',
    {
      scheme: 'https',
      host: 'live.staticflickr.com',
      server: '65535',
      photoId: '54518210014',
      secret: '0483ce805f',
    },
  ],
  [
    'https://farm66.staticflickr.com/65535/54518210014_0483ce805f_q.jpg', // Constructed.
    'photo',
    {
      scheme: 'https',
      host: 'farm66.staticflickr.com',
      server: '65535',
      photoId: '54518210014',
      secret: '0483ce805f',
      size: 'q',
    },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://live.staticflickr.com/65535/54518210014_0483ce805f_h.jpg',
  'https://live.staticflickr.com/65535/54518210014_0483ce805f_o.jpg',
  'https://live.staticflickr.com/photos/54518210014_0483ce805f_b.jpg', // Constructed.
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

  it('should build the main thumbnail from a photo read on its own server', () => {
    const value = 'https://live.staticflickr.com/65535/54518210014_0483ce805f_z.jpg'
    const expected = 'https://live.staticflickr.com/0/54518210014_0483ce805f_b.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })
})
