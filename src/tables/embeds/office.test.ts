import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { office } from './office.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://view.officeapps.live.com/op/embed.aspx?src=https%3A%2F%2Fexample.com%2Ffiles%2Fannual-report.docx',
    'document',
    { src: 'https://example.com/files/annual-report.docx' },
  ],
  [
    'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fexample.com%2Fdeck.pptx',
    'document',
    { src: 'https://example.com/deck.pptx' },
  ],
  [
    'https://view.officeapps.live.com/op/embed.aspx?src=%2F%2Fexample.com%2Fdeck.pptx',
    'document',
    { src: '//example.com/deck.pptx' },
  ],
  [
    'https://view.officeapps.live.com/op/embed.aspx?src=https%3A%2F%2Fexample.com%2FQ3%2520report.xlsx',
    'document',
    { src: 'https://example.com/Q3%20report.xlsx' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://view.officeapps.live.com/op/View.aspx?src=https%3A%2F%2Fexample.com%2Fdeck.pptx',
    'document',
    { src: 'https://example.com/deck.pptx' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://view.officeapps.live.com/op/embed.aspx',
  'https://view.officeapps.live.com/op/embed.aspx?src=%2Ffiles%2Fa.docx',
  'https://view.officeapps.live.com/op/generate.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx',
  'https://view.officeapps.live.com/x/op/embed.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx',
  'https://view.officeapps.live.com/op/embed.aspx/extra?src=https%3A%2F%2Fexample.com%2Fa.docx',
  'https://view.officeapps.live.com.evil.test/op/embed.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx',
  'https://evil.test/op/embed.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fexample.com%2Fdeck.pptx',
    'https://view.officeapps.live.com/op/embed.aspx?src=https://example.com/deck.pptx',
  ],
  [
    'http://view.officeapps.live.com/op/embed.aspx?src=http%3A%2F%2Fexample.com%2Fdeck.pptx',
    'https://view.officeapps.live.com/op/embed.aspx?src=http://example.com/deck.pptx',
  ],
  [
    'https://view.officeapps.live.com/op/embed.aspx?src=http%3A%2F%2Fexample.com%2Fdeck.pptx&wdStartOn=3&wdAr=1.7777777777777777',
    'https://view.officeapps.live.com/op/embed.aspx?src=http://example.com/deck.pptx',
  ],
  [
    'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx&wdOrigin=BROWSELINK&utm_source=newsletter',
    'https://view.officeapps.live.com/op/embed.aspx?src=https://example.com/a.docx',
  ],
  [
    'https://view.officeapps.live.com/op/embed.aspx?src=https%3A%2F%2Fexample.com%2Fuc%3Fexport%3Ddownload%26id%3Dabc',
    'https://view.officeapps.live.com/op/embed.aspx?src=https://example.com/uc?export=download%26id=abc',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://view.officeapps.live.com/op/View.aspx?src=https%3A%2F%2Fexample.com%2Fdeck.pptx',
    'https://view.officeapps.live.com/op/embed.aspx?src=https://example.com/deck.pptx',
  ],
]

describe('office', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(office, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(office.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(office, [value, expected], false)
  })

  it('should build a player that reads back the escapes of its file', () => {
    const value = { src: 'https://example.com/Q3%20report.xlsx' }
    const expected =
      'https://view.officeapps.live.com/op/embed.aspx?src=https://example.com/Q3%2520report.xlsx'

    expect(office.buildUrl('document', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(office, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(office, [value, expected], true)
    })
  })
})
