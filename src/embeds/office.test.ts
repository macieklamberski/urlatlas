import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { office } from './office.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://view.officeapps.live.com/op/View.aspx?src=https%3A%2F%2Fexample.com%2Fdeck.pptx',
    'document',
    { src: 'https://example.com/deck.pptx' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://view.officeapps.live.com/op/embed.aspx',
  'https://view.officeapps.live.com/op/embed.aspx?src=%2Ffiles%2Fa.docx',
  'https://view.officeapps.live.com/op/generate.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx',
  'https://view.officeapps.live.com/x/op/embed.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx',
  'https://view.officeapps.live.com/op/embed.aspx/extra?src=https%3A%2F%2Fexample.com%2Fa.docx',
  'https://view.officeapps.live.com.evil.test/op/embed.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx',
  'https://evil.test/op/embed.aspx?src=https%3A%2F%2Fexample.com%2Fa.docx',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://view.officeapps.live.com/op/View.aspx?src=https%3A%2F%2Fexample.com%2Fdeck.pptx',
    'https://view.officeapps.live.com/op/embed.aspx?src=https://example.com/deck.pptx',
  ],
]

describe('office', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(office, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(office.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(office, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(office, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(office, [value, expected], true)
    })
  })
})
