import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { ted } from './ted.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.ted.com/talks/ethan_zuckerman_listening_to_global_voices',
    'talk',
    { slug: 'ethan_zuckerman_listening_to_global_voices' },
  ],
  [
    'https://embed.ted.com/talks/ethan_zuckerman_listening_to_global_voices?language=ja',
    'talk',
    { slug: 'ethan_zuckerman_listening_to_global_voices', language: 'ja' },
  ],
  ['https://embed.ted.com/talks/ethan_zuckerman.html', 'talk', { slug: 'ethan_zuckerman' }],
  [
    'https://embed.ted.com/talks/lang/ja/ethan_zuckerman.html',
    'talk',
    { scheme: 'https', host: 'embed.ted.com', language: 'ja', slug: 'ethan_zuckerman' },
  ],
  [
    'https://embed.ted.com/talks/lang/ja/ethan_zuckerman',
    'talk',
    { scheme: 'https', host: 'embed.ted.com', language: 'ja', slug: 'ethan_zuckerman' },
  ],
  [
    'https://embed-ssl.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve.html',
    'talk',
    {
      scheme: 'https',
      host: 'embed-ssl.ted.com',
      slug: 'carol_dweck_the_power_of_believing_that_you_can_improve',
    },
  ],
  [
    'https://embed.ted.com/embed/ethan_zuckerman_listening_to_global_voices',
    'talk',
    {
      scheme: 'https',
      host: 'embed.ted.com',
      slug: 'ethan_zuckerman_listening_to_global_voices',
    },
  ],
  [
    'https://ted.com/talks/diana_laufenberg_3_ways_to_teach',
    'talk',
    { scheme: 'https', host: 'ted.com', slug: 'diana_laufenberg_3_ways_to_teach' },
  ],
  ['https://embed.ted.com/talks/66', 'talk', { slug: '66' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.ted.com/talks/diana_laufenberg_3_ways_to_teach',
    'talk',
    { scheme: 'https', host: 'ted.com', slug: 'diana_laufenberg_3_ways_to_teach' },
  ],
  [
    'https://embed.ted.com/TALKS/ethan_zuckerman_listening_to_global_voices',
    'talk',
    { slug: 'ethan_zuckerman_listening_to_global_voices' },
  ],
  [
    'https://embed.ted.com/talks/ethan_zuckerman_listening_to_global_voices/',
    'talk',
    { slug: 'ethan_zuckerman_listening_to_global_voices' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://embed.ted.com/about',
  'https://www.ted.com/playlists/123/something',
  'http://video.ted.com/talks/dynamic/DianaLaufenberg_2010X-medium.flv',
  'http://video.ted.com/assets/player/swf/EmbedPlayer.swf',
  'https://evil.test/talks/ethan_zuckerman.html',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.ted.com/talks/ethan_zuckerman.html',
    'https://embed.ted.com/talks/ethan_zuckerman',
  ],
  [
    'https://embed.ted.com/talks/lang/ja/ethan_zuckerman.html',
    'https://embed.ted.com/talks/ethan_zuckerman?language=ja',
  ],
  [
    'https://embed-ssl.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve.html',
    'https://embed.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve',
  ],
  [
    'https://embed.ted.com/embed/ethan_zuckerman_listening_to_global_voices?autoplay=true',
    'https://embed.ted.com/talks/ethan_zuckerman_listening_to_global_voices',
  ],
  [
    'https://ted.com/talks/diana_laufenberg_3_ways_to_teach?language=fr&utm_source=feed',
    'https://embed.ted.com/talks/diana_laufenberg_3_ways_to_teach?language=fr',
  ],
  [
    'https://embed.ted.com/talks/ethan_zuckerman.htmlx',
    'https://embed.ted.com/talks/ethan_zuckerman.htmlx',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.ted.com/talks/diana_laufenberg_3_ways_to_teach',
    'https://embed.ted.com/talks/diana_laufenberg_3_ways_to_teach',
  ],
  [
    'https://embed.ted.com/TALKS/ethan_zuckerman_listening_to_global_voices',
    'https://embed.ted.com/talks/ethan_zuckerman_listening_to_global_voices',
  ],
  [
    'https://embed.ted.com/Talks/Lang/ja/ethan_zuckerman.HTML',
    'https://embed.ted.com/talks/ethan_zuckerman?language=ja',
  ],
]

describe('ted', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(ted, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(ted.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ted, [value, expected], false)
  })

  it('should build the player of a talk', () => {
    const value = { slug: 'ethan_zuckerman_listening_to_global_voices' }
    const expected = 'https://embed.ted.com/talks/ethan_zuckerman_listening_to_global_voices'

    expect(ted.buildUrl('talk', value)).toBe(expected)
  })

  it('should build the player of a talk in a language', () => {
    const value = {
      slug: 'ethan_zuckerman_listening_to_global_voices',
      language: 'ja',
    }
    const expected =
      'https://embed.ted.com/talks/ethan_zuckerman_listening_to_global_voices?language=ja'

    expect(ted.buildUrl('talk', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(ted, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ted, [value, expected], true)
    })
  })
})
