import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tmz } from './tmz.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://share.tmz.com/videos/2021-12-13-121321-danny-carey-1322198/',
    'video',
    { slug: '2021-12-13-121321-danny-carey-1322198' },
  ],
  ['https://share.tmz.com/videos/0-aw46wcaj/', 'video', { slug: '0-aw46wcaj' }],
  [
    'https://share.tmz.com/watch/2024-07-12-071224-travis-kelce-1862808-319/',
    'video',
    { slug: '2024-07-12-071224-travis-kelce-1862808-319' },
  ],
  [
    'https://www.tmz.com/watch/2021-12-13-121321-danny-carey-1322198/',
    'video',
    { slug: '2021-12-13-121321-danny-carey-1322198' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://share.tmz.com/videos/2021-12-13-121321-danny-carey-1322198',
    'video',
    { slug: '2021-12-13-121321-danny-carey-1322198' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://share.tmz.com/x/videos/0-aw46wcaj/',
  'https://share.tmz.com/videos/0-aw46wcaj/extra/',
  'https://share.tmz.com/clips/0-aw46wcaj/',
  'https://share.tmz.com/videos/',
  'https://share.tmz.com/VIDEOS/0-aw46wcaj/',
  'https://evil.test/videos/0-aw46wcaj/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://share.tmz.com/watch/2024-07-12-071224-travis-kelce-1862808-319/',
    'https://share.tmz.com/videos/2024-07-12-071224-travis-kelce-1862808-319/',
  ],
  [
    'https://share.tmz.com/videos/0-aw46wcaj/?autoplay=true&utm_source=feed',
    'https://share.tmz.com/videos/0-aw46wcaj/',
  ],
  ['https://share.tmz.com/videos/0-AW46WCAJ/', 'https://share.tmz.com/videos/0-AW46WCAJ/'],
  [
    'https://www.tmz.com/watch/2021-12-13-121321-danny-carey-1322198/',
    'https://share.tmz.com/videos/2021-12-13-121321-danny-carey-1322198/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://share.tmz.com/watch/2021-12-13-121321-danny-carey-1322198',
    'https://share.tmz.com/videos/2021-12-13-121321-danny-carey-1322198/',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://share.tmz.com/videos/2021-12-13-121321-danny-carey-1322198/',
    'https://www.tmz.com/watch/2021-12-13-121321-danny-carey-1322198/',
  ],
]

describe('tmz', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(tmz, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(tmz.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tmz, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(tmz.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed of a video', () => {
    const value = { slug: '2021-12-13-121321-danny-carey-1322198' }
    const expected = 'https://share.tmz.com/videos/2021-12-13-121321-danny-carey-1322198/'

    expect(tmz.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(tmz, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tmz, [value, expected], true)
    })
  })
})
