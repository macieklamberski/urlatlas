import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { glomex } from './glomex.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://player.glomex.com/integration/1/integration.html?integrationId=40599x1hkkig7d8l&playlistId=v-debyi9cki6k1',
    'playlist',
    { integrationId: '40599x1hkkig7d8l', playlistId: 'v-debyi9cki6k1' },
  ],
  [
    'https://player.glomex.com/integration/1/integration.html?integrationId=eexbs16lxoopubw&playlistId=auto',
    'playlist',
    { integrationId: 'eexbs16lxoopubw', playlistId: 'auto' },
  ],
  [
    'https://player.glomex.com/integration/1.816.0/iframe-player.html?integrationId=40599x1hkkig7d8l&playlistId=v-cngjz644k31d&origin=glomex-player&playlistIndex=0&pageUrl=https%3A%2F%2Fexample.com%2Fpost',
    'playlist',
    { version: '1.816.0', integrationId: '40599x1hkkig7d8l', playlistId: 'v-cngjz644k31d' },
  ],
  [
    'https://player.glomex.com/integration/1.1604.0/integration.html?playlistId=v-debyi9cki6k1&integrationId=40599x1hkkig7d8l',
    'playlist',
    { version: '1.1604.0', integrationId: '40599x1hkkig7d8l', playlistId: 'v-debyi9cki6k1' },
  ],
  [
    'https://player.glomex.com/integration/1/integration.html?integrationId=eexbs16lxoopubw',
    'integration',
    { integrationId: 'eexbs16lxoopubw' },
  ],
  [
    'https://player.glomex.com/integration/1/iframe-player.html?integrationId=4059a01ikbaprha9',
    'integration',
    { version: '1', integrationId: '4059a01ikbaprha9' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://player.glomex.com/INTEGRATION/1/Integration.html?integrationId=eexbs16lxoopubw',
    'integration',
    { integrationId: 'eexbs16lxoopubw' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://player.glomex.com/integration/1/integration.html?playlistId=v-debyi9cki6k1',
  'https://player.glomex.com/integration/1/glomex-player.js?integrationId=40599x1hkkig7d8l',
  'https://player.glomex.com/x/integration/1/integration.html?integrationId=40599x1hkkig7d8l',
  'https://player.glomex.com/integration/1/integration.html/extra?integrationId=40599x1hkkig7d8l',
  'https://evil.test/integration/1/integration.html?integrationId=40599x1hkkig7d8l',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.glomex.com/integration/1.816.0/iframe-player.html?integrationId=40599x1hkkig7d8l&playlistId=v-cngjz644k31d&origin=glomex-player&playlistIndex=0&pageUrl=https%3A%2F%2Fexample.com%2Fpost',
    'https://player.glomex.com/integration/1/integration.html?integrationId=40599x1hkkig7d8l&playlistId=v-cngjz644k31d',
  ],
  [
    'http://player.glomex.com/integration/1/integration.html?integrationId=eexbs16lxoopubw',
    'https://player.glomex.com/integration/1/integration.html?integrationId=eexbs16lxoopubw',
  ],
  [
    'https://player.glomex.com/integration/1.1604.0/integration.html?playlistId=v-debyi9cki6k1&integrationId=40599x1hkkig7d8l',
    'https://player.glomex.com/integration/1/integration.html?integrationId=40599x1hkkig7d8l&playlistId=v-debyi9cki6k1',
  ],
]

describe('glomex', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(glomex, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(glomex.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(glomex, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(glomex, [value, key, params], true)
    })
  })
})
