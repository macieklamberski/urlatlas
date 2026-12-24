import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { rssCom } from './rssCom.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://player.rss.com/allouttabubblegum/2949933?v=2',
    'episode',
    { show: 'allouttabubblegum', episodeId: '2949933' },
  ],
  [
    'https://player.rss.com/allouttabubblegum/2949933?time=30',
    'episode',
    { show: 'allouttabubblegum', episodeId: '2949933', time: '30' },
  ],
  ['https://player.rss.com/allouttabubblegum?v=2', 'podcast', { show: 'allouttabubblegum' }],
  ['https://player.rss.com/allouttabubblegum/latest?v=2', 'latest', { show: 'allouttabubblegum' }],
  ['https://rss.com/podcasts/allouttabubblegum/', 'podcast', { show: 'allouttabubblegum' }],
  [
    'https://player.rss.com/allouttabubblegum/episodes?v=2',
    'podcast',
    { show: 'allouttabubblegum', word: 'episodes' },
  ],
  [
    'https://player.rss.com/allouttabubblegum/x2949933?v=2',
    'podcast',
    { show: 'allouttabubblegum', word: 'x2949933' },
  ],
  [
    'https://player.rss.com/allouttabubblegum/LATEST?v=2',
    'podcast',
    { show: 'allouttabubblegum', word: 'LATEST' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://player.rss.com/allouttabubblegum/2949933/',
    'episode',
    { show: 'allouttabubblegum', episodeId: '2949933' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://player.rss.com/?v=2',
  'https://player.rss.com/allouttabubblegum/2949933/extra?v=2',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.rss.com/allouttabubblegum/latest',
    'https://player.rss.com/allouttabubblegum/latest?v=2',
  ],
  [
    'https://player.rss.com/allouttabubblegum/2949933',
    'https://player.rss.com/allouttabubblegum/2949933?v=2',
  ],
  [
    'https://player.rss.com/allouttabubblegum/2949933?theme=dark&v=2',
    'https://player.rss.com/allouttabubblegum/2949933?v=2',
  ],
  [
    'https://player.rss.com/allouttabubblegum/episodes?v=2',
    'https://player.rss.com/allouttabubblegum?v=2',
  ],
  [
    'https://player.rss.com/allouttabubblegum/trailer?time=30',
    'https://player.rss.com/allouttabubblegum?v=2&time=30',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.rss.com/allouttabubblegum/2949933?v=2',
    'https://rss.com/podcasts/allouttabubblegum/2949933/',
  ],
  [
    'https://player.rss.com/allouttabubblegum/latest?v=2',
    'https://rss.com/podcasts/allouttabubblegum/',
  ],
  ['https://player.rss.com/allouttabubblegum?v=2', 'https://rss.com/podcasts/allouttabubblegum/'],
  [
    'https://player.rss.com/allouttabubblegum/episodes?v=2',
    'https://rss.com/podcasts/allouttabubblegum/',
  ],
]

describe('rssCom', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(rssCom, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(rssCom.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(rssCom, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(rssCom.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(rssCom, [value, key, params], true)
    })
  })
})
