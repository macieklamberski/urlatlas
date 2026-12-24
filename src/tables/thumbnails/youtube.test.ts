import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { youtube } from './youtube.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    'video',
    { scheme: 'https', videoId: 'dQw4w9WgXcQ' },
  ],
]

const aliasThumbnailCases: Array<ThumbnailCase> = [
  [
    'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    'video',
    { scheme: 'https', host: 'i.ytimg.com', videoId: 'dQw4w9WgXcQ', file: 'maxresdefault.jpg' },
  ],
  [
    'https://i3.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    'video',
    { scheme: 'https', host: 'i3.ytimg.com', videoId: 'dQw4w9WgXcQ', file: 'hqdefault.jpg' },
  ],
  [
    'https://img.youtube.com/vi/dQw4w9WgXcQ/0.jpg',
    'video',
    { scheme: 'https', host: 'img.youtube.com', videoId: 'dQw4w9WgXcQ', file: '0.jpg' },
  ],
  [
    'https://i.ytimg.com/vi_webp/dQw4w9WgXcQ/hqdefault.webp',
    'video',
    { scheme: 'https', host: 'i.ytimg.com', videoId: 'dQw4w9WgXcQ', file: 'hqdefault.webp' },
  ],
  [
    'https://i.ytimg.com/an_webp/dQw4w9WgXcQ/mqdefault_6s.webp',
    'video',
    { scheme: 'https', host: 'i.ytimg.com', videoId: 'dQw4w9WgXcQ', file: 'mqdefault_6s.webp' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://s.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
  'https://i.ytimg.com/an/UCuAXFkgsw1L7xaCfnd5JJOw/featured_channel.jpg',
  'https://i.ytimg.com/vi_blogger/dQw4w9WgXcQ/hqdefault.jpg',
  'https://i.ytimg.com.example.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
]

describe('youtube', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(youtube, [value, key, params], false)
  })

  it.each(aliasThumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(youtube, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(youtube.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a video', () => {
    const values = { videoId: 'dQw4w9WgXcQ' }
    const expected = 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg'

    expect(youtube.buildUrl('video', values)).toBe(expected)
  })

  it('should write a poster read on any image host as the main thumbnail', () => {
    const value = 'https://img.youtube.com/vi_webp/dQw4w9WgXcQ/sddefault.webp'
    const expected = 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg'

    expect(youtube.getMainUrl(value)).toBe(expected)
  })
})
