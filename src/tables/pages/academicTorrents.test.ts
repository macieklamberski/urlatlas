import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { academicTorrents } from './academicTorrents.js'

const pageCases: Array<PageCase> = [
  [
    'https://academictorrents.com/collection/arxiv/browse',
    'collection',
    { collection: 'arxiv', scheme: 'https' },
  ],
  [
    'https://academictorrents.com/collection/arxiv',
    'collection',
    { collection: 'arxiv', scheme: 'https' },
  ],
  [
    'https://academictorrents.com/collection/arxiv.xml',
    'collection',
    { collection: 'arxiv', scheme: 'https' },
  ],
  [
    'https://academictorrents.com/collection/arxiv.csv',
    'collection',
    { collection: 'arxiv', scheme: 'https' },
  ],
  [
    'https://academictorrents.com/collection/arxiv?sort_field=added&sort_dir=DESC',
    'collection',
    { collection: 'arxiv', scheme: 'https' },
  ],
  ['https://academictorrents.com/', 'home', { scheme: 'https' }],
  ['https://academictorrents.com/rss.xml', 'home', { scheme: 'https' }],
  ['https://academictorrents.com/database.xml', 'home', { scheme: 'https' }],
  [
    'https://academictorrents.com/details/c5d6a5ce3f0be00931c381e95872e6b71d10c59f',
    'home',
    { scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://academictorrents.com/collection/ARXIV',
    'collection',
    { collection: 'arxiv', scheme: 'https' },
  ],
  [
    'https://academictorrents.com/collection/arxiv/',
    'collection',
    { collection: 'arxiv', scheme: 'https' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://academictorrents.com/collection/arxiv.xml',
    'https://academictorrents.com/collection/arxiv',
  ],
  [
    'https://academictorrents.com/collection/arxiv.csv',
    'https://academictorrents.com/collection/arxiv',
  ],
]

describe('academicTorrents', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(academicTorrents, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(academicTorrents, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(academicTorrents, [value, expected], false)
    })
  })
})
