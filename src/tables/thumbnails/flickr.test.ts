import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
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
  [
    'http://farm2.static.flickr.com/1212/1285026452_0aeb38b6e6.jpg',
    'photo',
    {
      scheme: 'http',
      host: 'farm2.static.flickr.com',
      server: '1212',
      photoId: '1285026452',
      secret: '0aeb38b6e6',
    },
  ],
  [
    'https://static.flickr.com/65535/54518210014_0483ce805f_z.jpg',
    'photo',
    {
      scheme: 'https',
      host: 'static.flickr.com',
      server: '65535',
      photoId: '54518210014',
      secret: '0483ce805f',
      size: 'z',
    },
  ],
  [
    'https://c2.staticflickr.com/2/1728/41828692835_02163bd116_z.jpg',
    'photo',
    {
      scheme: 'https',
      host: 'c2.staticflickr.com',
      farm: '2',
      server: '1728',
      photoId: '41828692835',
      secret: '02163bd116',
      size: 'z',
    },
  ],
  [
    'https://c1.staticflickr.com/2/1728/41828692835_02163bd116.jpg',
    'photo',
    {
      scheme: 'https',
      host: 'c1.staticflickr.com',
      farm: '2',
      server: '1728',
      photoId: '41828692835',
      secret: '02163bd116',
    },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://live.staticflickr.com/65535/54518210014_0483ce805f_z_d.jpg',
  'https://live.staticflickr.com/65535/54518210014_0483ce805f_d.jpg',
  'https://c2.staticflickr.com/4/3923/14153320789_7d2aba6cdb_z_d.jpg',
  'http://farm1.static.flickr.com/128/369567678_83a23981ba_d.jpg',
  'https://live.staticflickr.com/65535/54518210014_0483ce805f_h.jpg',
  'https://live.staticflickr.com/65535/54518210014_0483ce805f_o.jpg',
  'https://live.staticflickr.com/photos/54518210014_0483ce805f_b.jpg', // Constructed.
  'https://c2.staticflickr.com/photos/1728/41828692835_02163bd116_z.jpg', // Constructed.
  'https://c2.staticflickr.com/2/1511/24873243915_dd5220e41c_k.jpg',
  'https://www.flickr.com/2/1728/41828692835_02163bd116_z.jpg', // Constructed.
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

  it('should drop the query from the main thumbnail', () => {
    const value = 'http://farm2.static.flickr.com/1331/544635637_3e8364314a.jpg?v=0'
    const expected = 'http://live.staticflickr.com/0/544635637_3e8364314a_b.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should build the main thumbnail from a photo read behind its farm', () => {
    const value = 'https://c2.staticflickr.com/2/1728/41828692835_02163bd116_z.jpg'
    const expected = 'https://live.staticflickr.com/0/41828692835_02163bd116_b.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should build the main thumbnail from a photo read on its own server', () => {
    const value = 'https://live.staticflickr.com/65535/54518210014_0483ce805f_z.jpg'
    const expected = 'https://live.staticflickr.com/0/54518210014_0483ce805f_b.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })
})
