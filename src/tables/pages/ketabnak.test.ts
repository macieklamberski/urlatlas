import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { ketabnak } from './ketabnak.js'

const pageCases: Array<PageCase> = [
  ['https://www.ketabnak.com/cat/1019', 'category', { categoryId: '1019', scheme: 'https' }],
  [
    'https://www.ketabnak.com/cat/1019/%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE-%D9%81%D9%84%D8%B3%D9%81%D9%87',
    'category',
    { categoryId: '1019', scheme: 'https' },
  ],
  ['https://www.ketabnak.com/rss?subcat=1019', 'category', { categoryId: '1019', scheme: 'https' }],
  [
    'https://www.ketabnak.com/rss/index.php?subcat=1019',
    'category',
    { categoryId: '1019', scheme: 'https' },
  ],
  ['https://www.ketabnak.com/', 'home', { scheme: 'https' }],
  ['https://www.ketabnak.com/rss', 'home', { scheme: 'https' }],
  ['https://www.ketabnak.com/book/138087/%D9%BE%D8%AF%D8%B1', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.ketabnak.com/rss/?subcat=1019',
    'category',
    { categoryId: '1019', scheme: 'https' },
  ],
  ['https://ketabnak.com/cat/1019', 'category', { categoryId: '1019', scheme: 'https' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.ketabnak.com/cat/1019/%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE-%D9%81%D9%84%D8%B3%D9%81%D9%87',
    'https://www.ketabnak.com/cat/1019',
  ],
  ['https://www.ketabnak.com/rss?subcat=1019', 'https://www.ketabnak.com/cat/1019'],
  ['https://www.ketabnak.com/rss/index.php?subcat=1019', 'https://www.ketabnak.com/cat/1019'],
]

describe('ketabnak', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ketabnak, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(ketabnak, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(ketabnak, [value, expected], false)
    })
  })
})
