import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { transistor } from './transistor.js'

const embedCases: Array<EmbedCase> = [
  ['https://share.transistor.fm/e/c3be87f9', 'episode', { id: 'c3be87f9' }],
  ['https://share.transistor.fm/e/c3be87f9/dark', 'episode', { id: 'c3be87f9', option: 'dark' }],
  ['https://share.transistor.fm/s/c3be87f9', 'episode', { id: 'c3be87f9' }],
  ['https://share.transistor.fm/e/9c9c187c#t=20m55s', 'episode', { id: '9c9c187c', t: '20m55s' }],
  [
    'https://share.transistor.fm/e/9c9c187c/dark#t=20m55s',
    'episode',
    { id: '9c9c187c', option: 'dark', t: '20m55s' },
  ],
  ['https://share.transistor.fm/e/megamaker/latest', 'latest', { slug: 'megamaker' }],
  ['https://share.transistor.fm/e/megamaker/playlist', 'playlist', { slug: 'megamaker' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://share.transistor.fm/e/megamaker/Latest', 'latest', { slug: 'megamaker' }],
  ['https://share.transistor.fm/e/c3be87f9/', 'episode', { id: 'c3be87f9' }],
]

const refusedEmbedValues: Array<string> = [
  'https://share.transistor.fm/e/c3be87f9.mp3',
  'https://share.transistor.fm/s/668ca5be.mp3',
  'https://share.transistor.fm/s/668ca5be/8a7b6c5d.vtt',
  'https://share.transistor.fm/e',
  'https://share.transistor.fm/pricing',
  'https://evil.test/e/c3be87f9',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://share.transistor.fm/s/c3be87f9', 'https://share.transistor.fm/e/c3be87f9'],
  ['https://share.transistor.fm/e/c3be87f9/dark', 'https://share.transistor.fm/e/c3be87f9'],
  [
    'https://share.transistor.fm/e/9c9c187c#t=20m55s',
    'https://share.transistor.fm/e/9c9c187c#t=20m55s',
  ],
  [
    'https://share.transistor.fm/e/9c9c187c/dark#t=20m55s',
    'https://share.transistor.fm/e/9c9c187c#t=20m55s',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://share.transistor.fm/e/megamaker/Latest',
    'https://share.transistor.fm/e/megamaker/latest',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://share.transistor.fm/e/9c9c187c', 'https://share.transistor.fm/s/9c9c187c'],
]

describe('transistor', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(transistor, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(transistor.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(transistor, [value, expected], false)
  })

  it('should write the start of an episode into the fragment', () => {
    const value = {
      id: '9c9c187c',
      t: '20m55s',
    }
    const expected = 'https://share.transistor.fm/e/9c9c187c#t=20m55s'

    expect(transistor.buildUrl('episode', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(transistor.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(transistor, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(transistor, [value, expected], true)
    })
  })
})
