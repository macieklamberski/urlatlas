import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { cloudflarestream } from './cloudflarestream.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/thumbnails/thumbnail.jpg',
    'video',
    {
      scheme: 'https',
      host: 'customer-2haawx7cuvbfttcn.cloudflarestream.com',
      videoId: '35d8788a685e8cd8db81e6f3e2269e2a',
    },
  ],
  [
    'https://videodelivery.net/5653cfd537db1edbed98c5c0119f390c/thumbnails/thumbnail.jpg',
    'video',
    { scheme: 'https', videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://iframe.videodelivery.net/5653cfd537db1edbed98c5c0119f390c/thumbnails/thumbnail.jpg',
  'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/iframe',
  'https://evil.test/35d8788a685e8cd8db81e6f3e2269e2a/thumbnails/thumbnail.jpg',
]

describe('cloudflarestream', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(cloudflarestream, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(cloudflarestream.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail on the publisher host', () => {
    const values = {
      host: 'customer-2haawx7cuvbfttcn.cloudflarestream.com',
      videoId: '35d8788a685e8cd8db81e6f3e2269e2a',
    }
    const expected =
      'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/thumbnails/thumbnail.jpg'

    expect(cloudflarestream.buildUrl('video', values)).toBe(expected)
  })

  it('should build the thumbnail on the bare shared host without a publisher host', () => {
    const values = { videoId: '5653cfd537db1edbed98c5c0119f390c' }
    const expected =
      'https://videodelivery.net/5653cfd537db1edbed98c5c0119f390c/thumbnails/thumbnail.jpg'

    expect(cloudflarestream.buildUrl('video', values)).toBe(expected)
  })
})
