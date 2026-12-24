import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { note as notePlatform } from '../../platforms/note.js'
import { note } from './note.js'

const embedCases: Array<EmbedCase> = [
  ['https://note.com/embed/notes/nf938ce640465', 'note', { note: 'nf938ce640465' }],
  ['https://note.mu/embed/notes/nf938ce640465', 'note', { note: 'nf938ce640465' }],
  [
    'https://note.com/katayuma/n/nf938ce640465',
    'note',
    { username: 'katayuma', note: 'nf938ce640465' },
  ],
  [
    'https://note.com/katayuma/n/nf938ce640465/summary',
    'note',
    { username: 'katayuma', note: 'nf938ce640465', page: 'summary' },
  ],
  ['https://note.com/notes/nf938ce640465', 'note', { note: 'nf938ce640465' }],
  [
    'https://biz.note.com/n/n449782c9c270',
    'note',
    { scheme: 'https', host: 'biz.note.com', note: 'n449782c9c270' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://note.com/Embed/Notes/nf938ce640465', 'note', { note: 'nf938ce640465' }],
  ['https://note.com/embed/notes/nf938ce640465/', 'note', { note: 'nf938ce640465' }],
]

const refusedEmbedValues: Array<string> = [
  'https://note.com/',
  'https://note.com/katayuma',
  'https://note.com/n/nf938ce640465',
  'https://note.com/embed/notes/katayuma/nf938ce640465',
  'https://evil.test/katayuma/n/nf938ce640465',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://note.com/katayuma/n/nf938ce640465', 'https://note.com/embed/notes/nf938ce640465'],
  ['https://note.mu/embed/notes/nf938ce640465', 'https://note.com/embed/notes/nf938ce640465'],
  ['https://biz.note.com/n/n449782c9c270', 'https://note.com/embed/notes/n449782c9c270'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://note.com/Embed/Notes/nf938ce640465/', 'https://note.com/embed/notes/nf938ce640465'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://note.com/embed/notes/nf938ce640465', 'https://note.com/notes/nf938ce640465'],
]

describe('note', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(note, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(note.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(note, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(note.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed from the values of a note page', () => {
    const value = notePlatform.pages.readUrl('https://note.com/katayuma/n/nf938ce640465')?.values
    const expected = 'https://note.com/embed/notes/nf938ce640465'

    expect(note.buildUrl('note', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(note, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(note, [value, expected], true)
    })
  })
})
