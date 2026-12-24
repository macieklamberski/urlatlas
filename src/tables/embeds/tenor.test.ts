import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tenor } from './tenor.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.tenor.com/embed/16892698', 'post', { id: '16892698' }],
  ['https://tenor.com/EMBED/16892698', 'post', { id: '16892698' }],
  ['https://tenor.com/embed/16892698/', 'post', { id: '16892698' }],
  [
    'https://tenor.com/VIEW/16892698',
    'post',
    { scheme: 'https', host: 'tenor.com', id: '16892698' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://tenor.com/search/cats-gifs',
  'https://tenor.com/es/embed/16892698',
  'https://tenor.com/view-all/view/16892698',
  'https://media.tenor.com/embed/16892698',
  'https://evil.test/embed/16892698',
  'https://tenor.com.evil.test/embed/16892698',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://tenor.com/embed/16892698?utm_source=share', 'https://tenor.com/embed/16892698'],
  ['http://tenor.co/embed/16892698', 'https://tenor.com/embed/16892698'],
  ['https://tenor.com/view/madam-cj-walker-gif-16892698', 'https://tenor.com/embed/16892698'],
  ['https://tenor.com/pt-BR/view/16892698', 'https://tenor.com/embed/16892698'],
  ['https://tenor.com/embed/..%2Fx', 'https://tenor.com/embed/..%2Fx'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.tenor.com/Embed/16892698/', 'https://tenor.com/embed/16892698'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://tenor.com/embed/16892698', 'https://tenor.com/view/16892698'],
]

describe('tenor', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(tenor, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(tenor.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tenor, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(tenor.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(tenor, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tenor, [value, expected], true)
    })
  })
})
