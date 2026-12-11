import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { googlebooks } from './googlebooks.js'

const embedCases: Array<EmbedCase> = [
  ['https://books.google.com/books?id=Fp1ct-bKYdcC&output=embed', 'volume', { id: 'Fp1ct-bKYdcC' }],
  [
    'https://books.google.co.uk/books?id=Fp1ct-bKYdcC&output=embed',
    'volume',
    { scheme: 'https', host: 'books.google.co.uk', id: 'Fp1ct-bKYdcC' },
  ],
  [
    'https://books.google.com/books?id=IpNDAQAAMAAJ&pg=PA4&q=Loyalsock&output=embed',
    'volume',
    { id: 'IpNDAQAAMAAJ', pg: 'PA4', q: 'Loyalsock' },
  ],
  [
    'https://books.google.com/books?id=WZdCAwAAQBAJ&pg=PA12',
    'volume',
    { scheme: 'https', host: 'books.google.com', id: 'WZdCAwAAQBAJ', pg: 'PA12' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://books.google.com/BOOKS?id=Fp1ct-bKYdcC&output=embed', 'volume', { id: 'Fp1ct-bKYdcC' }],
]

const refusedEmbedValues: Array<string> = [
  'https://books.google.com/ngrams/interactive_chart?content=x',
  'https://books.google.com/ebooks?id=Fp1ct-bKYdcC',
  'https://books.google.com/books/about?id=Fp1ct-bKYdcC',
  'https://books.google.com/books',
  'https://books.google.evil.test/books?id=Fp1ct-bKYdcC&output=embed',
  'https://play.google.com/books?id=Fp1ct-bKYdcC&output=embed',
  'https://evil.test/books?id=Fp1ct-bKYdcC&output=embed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://books.google.com/books?id=Gqz3UF5FbI0C&lpg=PP1&dq=mcafee&hl=de&pg=PP1&output=embed',
    'https://books.google.com/books?id=Gqz3UF5FbI0C&output=embed&pg=PP1&dq=mcafee',
  ],
  [
    'https://books.google.com.au/books?id=3bm6g7DHDjAC&output=embed',
    'https://books.google.com/books?id=3bm6g7DHDjAC&output=embed',
  ],
  [
    'https://books.google.com/books?id=ELieXMxR1h4C&pg=PP1',
    'https://books.google.com/books?id=ELieXMxR1h4C&output=embed&pg=PP1',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://books.google.de/BOOKS?id=Fp1ct-bKYdcC&OUTPUT=EMBED',
    'https://books.google.com/books?id=Fp1ct-bKYdcC&output=embed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://books.google.com/books?id=Fp1ct-bKYdcC&pg=PA433&output=embed',
    'https://books.google.com/books?id=Fp1ct-bKYdcC&pg=PA433',
  ],
]

describe('googlebooks', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(googlebooks, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(googlebooks.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(googlebooks, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(googlebooks.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(googlebooks, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(googlebooks, [value, expected], true)
    })
  })
})
