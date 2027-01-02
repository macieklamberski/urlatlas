import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { podpoint } from './podpoint.js'

const pageCases: Array<PageCase> = [
  ['https://podpoint.com/faith-in-five', 'podcast', { podcast: 'faith-in-five', scheme: 'https' }],
  [
    'https://media.podpoint.com/faith-in-five',
    'podcast',
    { host: 'media.podpoint.com', podcast: 'faith-in-five', scheme: 'https' },
  ],
  [
    'https://media.podpoint.com/faith-in-five/the-power-5050-mercies-new-every-morning',
    'podcast',
    { host: 'media.podpoint.com', podcast: 'faith-in-five', scheme: 'https' },
  ],
  [
    'https://podpoint.com/index.php/faith-in-five',
    'podcast',
    { host: 'podpoint.com', podcast: 'faith-in-five', scheme: 'https' },
  ],
  [
    'https://media.podpoint.com/faith-in-five/posts.rss',
    'podcast',
    { host: 'media.podpoint.com', podcast: 'faith-in-five', scheme: 'https' },
  ],
  ['https://podpoint.com', 'home', { scheme: 'https' }],
  ['https://media.podpoint.com/', 'home', { host: 'media.podpoint.com', scheme: 'https' }],
  [
    'https://podpoint.com/feed/8923',
    'home',
    { host: 'podpoint.com', podcastId: '8923', scheme: 'https' },
  ],
  [
    'https://podpoint.com/feed/10729/audio',
    'home',
    { host: 'podpoint.com', podcastId: '10729', scheme: 'https' },
  ],
  [
    'https://media.podpoint.com/feed/8923',
    'home',
    { host: 'media.podpoint.com', podcastId: '8923', scheme: 'https' },
  ],
  [
    'https://podpoint.com/index.php/feed/8923',
    'home',
    { host: 'podpoint.com', podcastId: '8923', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://podpoint.com/faith-in-five/', 'podcast', { podcast: 'faith-in-five', scheme: 'https' }],
  [
    'https://www.podpoint.com/faith-in-five',
    'podcast',
    { podcast: 'faith-in-five', scheme: 'https' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://media.podpoint.com/faith-in-five', 'https://podpoint.com/faith-in-five'],
  ['https://podpoint.com/index.php/faith-in-five', 'https://podpoint.com/faith-in-five'],
  ['https://media.podpoint.com/faith-in-five/posts.rss', 'https://podpoint.com/faith-in-five'],
  ['https://media.podpoint.com/feed/8923', 'https://podpoint.com/'],
]

describe('podpoint', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(podpoint, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(podpoint, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(podpoint, [value, expected], false)
    })
  })
})
