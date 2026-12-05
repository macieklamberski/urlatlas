import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { tenor } from './tenor.js'

const playerCases: Array<PlayerCase> = [
  ['https://tenor.com/embed/16892698', 'post', { id: '16892698' }],
  [
    'https://tenor.co/embed/16892698',
    'post',
    { scheme: 'https', host: 'tenor.co', id: '16892698' },
  ],
  [
    'https://tenor.com/view/madam-cj-walker-gif-16892698',
    'post',
    { scheme: 'https', host: 'tenor.com', slug: 'madam-cj-walker-gif', id: '16892698' },
  ],
  [
    'https://tenor.com/view/16892698',
    'post',
    { scheme: 'https', host: 'tenor.com', id: '16892698' },
  ],
  [
    'https://tenor.com/es/view/madam-cj-walker-gif-16892698',
    'post',
    {
      scheme: 'https',
      host: 'tenor.com',
      language: 'es',
      slug: 'madam-cj-walker-gif',
      id: '16892698',
    },
  ],
  [
    'https://tenor.com/pt-BR/view/16892698',
    'post',
    { scheme: 'https', host: 'tenor.com', language: 'pt-BR', id: '16892698' },
  ],
  ['https://tenor.co/view/16892698', 'post', { scheme: 'https', host: 'tenor.co', id: '16892698' }],
  ['https://tenor.com/embed/embed.js', 'post', { id: 'embed.js' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.tenor.com/embed/16892698', 'post', { id: '16892698' }],
  ['https://tenor.com/EMBED/16892698', 'post', { id: '16892698' }],
  ['https://tenor.com/embed/16892698/', 'post', { id: '16892698' }],
  [
    'https://tenor.com/VIEW/16892698',
    'post',
    { scheme: 'https', host: 'tenor.com', id: '16892698' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://tenor.com/search/cats-gifs',
  'https://tenor.com/es/embed/16892698',
  'https://tenor.com/view-all/view/16892698',
  'https://media.tenor.com/embed/16892698',
  'https://evil.test/embed/16892698',
  'https://tenor.com.evil.test/embed/16892698',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://tenor.com/embed/16892698?utm_source=share', 'https://tenor.com/embed/16892698'],
  ['http://tenor.co/embed/16892698', 'https://tenor.com/embed/16892698'],
  ['https://tenor.com/view/madam-cj-walker-gif-16892698', 'https://tenor.com/embed/16892698'],
  ['https://tenor.com/pt-BR/view/16892698', 'https://tenor.com/embed/16892698'],
  ['https://tenor.com/embed/..%2Fx', 'https://tenor.com/embed/..%2Fx'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.tenor.com/Embed/16892698/', 'https://tenor.com/embed/16892698'],
]

describe('tenor', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(tenor, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(tenor.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tenor, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(tenor, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tenor, [value, expected], true)
    })
  })
})
