import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { cloudflarestream } from './cloudflarestream.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://customer-qz3v4c7e4vfly110.cloudflarestream.com/beb50392b3f14f49b01fb75b20d4cef7/iframe',
    'video',
    {
      scheme: 'https',
      host: 'customer-qz3v4c7e4vfly110.cloudflarestream.com',
      videoId: 'beb50392b3f14f49b01fb75b20d4cef7',
    },
  ],
  [
    'https://customer-qz3v4c7e4vfly110.cloudflarestream.com/12d9fb47f8bf1560187d3b57c26816f1/iframe?preload=metadata&startTime=90',
    'video',
    {
      scheme: 'https',
      host: 'customer-qz3v4c7e4vfly110.cloudflarestream.com',
      videoId: '12d9fb47f8bf1560187d3b57c26816f1',
      startTime: '90',
    },
  ],
  [
    'https://customer-qz3v4c7e4vfly110.cloudflarestream.com/beb50392b3f14f49b01fb75b20d4cef7/watch',
    'video',
    {
      scheme: 'https',
      host: 'customer-qz3v4c7e4vfly110.cloudflarestream.com',
      videoId: 'beb50392b3f14f49b01fb75b20d4cef7',
    },
  ],
  [
    'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiI5YzJlNDFhNyJ9.c2lnbmF0dXJl/iframe',
    'video',
    {
      scheme: 'https',
      host: 'customer-2haawx7cuvbfttcn.cloudflarestream.com',
      videoId: 'eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiI5YzJlNDFhNyJ9.c2lnbmF0dXJl',
    },
  ],
  [
    'https://iframe.videodelivery.net/5653cfd537db1edbed98c5c0119f390c',
    'video',
    { videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
  [
    'https://videodelivery.net/5653cfd537db1edbed98c5c0119f390c/iframe',
    'video',
    { videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
  [
    'https://watch.videodelivery.net/5653cfd537db1edbed98c5c0119f390c',
    'video',
    { videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
  [
    'https://iframe.cloudflarestream.com/5653cfd537db1edbed98c5c0119f390c',
    'video',
    { videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
  [
    'https://watch.cloudflarestream.com/5653cfd537db1edbed98c5c0119f390c',
    'video',
    { videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
  [
    'https://embed.videodelivery.net/embed/r4xu.fla9.latest.js?video=5653cfd537db1edbed98c5c0119f390c',
    'video',
    { loader: 'r4xu.fla9.latest', videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
  [
    'https://embed.cloudflarestream.com/embed/r4xu.fla9.latest.js?video=5653cfd537db1edbed98c5c0119f390c',
    'video',
    { loader: 'r4xu.fla9.latest', videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/iframe/',
    'video',
    {
      scheme: 'https',
      host: 'customer-2haawx7cuvbfttcn.cloudflarestream.com',
      videoId: '35d8788a685e8cd8db81e6f3e2269e2a',
    },
  ],
  [
    'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/IFRAME',
    'video',
    {
      scheme: 'https',
      host: 'customer-2haawx7cuvbfttcn.cloudflarestream.com',
      videoId: '35d8788a685e8cd8db81e6f3e2269e2a',
    },
  ],
  [
    'https://iframe.videodelivery.net/5653cfd537db1edbed98c5c0119f390c/',
    'video',
    { videoId: '5653cfd537db1edbed98c5c0119f390c' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a',
  'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/thumbnails/thumbnail.jpg',
  'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/embed/35d8788a685e8cd8db81e6f3e2269e2a/iframe',
  'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/iframe/embed',
  'https://videodelivery.net/5653cfd537db1edbed98c5c0119f390c',
  'https://embed.videodelivery.net/5653cfd537db1edbed98c5c0119f390c',
  'https://iframe.videodelivery.net/embed/5653cfd537db1edbed98c5c0119f390c',
  'https://embed.videodelivery.net/embed/r4xu.fla9.latest.js',
  'https://evil.test/35d8788a685e8cd8db81e6f3e2269e2a/iframe',
  'https://customer-2haawx7cuvbfttcn.cloudflarestream.com.evil.test/35d8788a685e8cd8db81e6f3e2269e2a/iframe',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://customer-qz3v4c7e4vfly110.cloudflarestream.com/beb50392b3f14f49b01fb75b20d4cef7/iframe?controls=false&muted=true&preload=metadata&loop=true&autoplay=true&poster=https%3A%2F%2Fexample.com%2Fposter.jpg',
    'https://customer-qz3v4c7e4vfly110.cloudflarestream.com/beb50392b3f14f49b01fb75b20d4cef7/iframe?loop=true',
  ],
  [
    'https://customer-qz3v4c7e4vfly110.cloudflarestream.com/beb50392b3f14f49b01fb75b20d4cef7/watch?startTime=90',
    'https://customer-qz3v4c7e4vfly110.cloudflarestream.com/beb50392b3f14f49b01fb75b20d4cef7/iframe?startTime=90',
  ],
  [
    'https://videodelivery.net/5653cfd537db1edbed98c5c0119f390c/iframe',
    'https://iframe.videodelivery.net/5653cfd537db1edbed98c5c0119f390c',
  ],
  [
    'https://watch.cloudflarestream.com/5653cfd537db1edbed98c5c0119f390c?loop=true',
    'https://iframe.videodelivery.net/5653cfd537db1edbed98c5c0119f390c?loop=true',
  ],
  [
    'https://embed.videodelivery.net/embed/r4xu.fla9.latest.js?video=5653cfd537db1edbed98c5c0119f390c',
    'https://iframe.videodelivery.net/5653cfd537db1edbed98c5c0119f390c',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/iframe/',
    'https://customer-2haawx7cuvbfttcn.cloudflarestream.com/35d8788a685e8cd8db81e6f3e2269e2a/iframe',
  ],
]

describe('cloudflarestream', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(cloudflarestream, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(cloudflarestream.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(cloudflarestream, [value, expected], false)
  })

  it('should build the shared player of a video', () => {
    const value = cloudflarestream.buildUrl('video', {
      videoId: '5653cfd537db1edbed98c5c0119f390c',
    })

    expect(value).toBe('https://iframe.videodelivery.net/5653cfd537db1edbed98c5c0119f390c')
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(cloudflarestream, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(cloudflarestream, [value, expected], true)
    })
  })
})
