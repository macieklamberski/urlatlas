import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { note } from './note.js'

const pageCases: Array<PageCase> = [
  [
    'https://note.com/bob_smith',
    'user',
    { host: 'note.com', username: 'bob_smith', scheme: 'https' },
  ],
  [
    'https://note.com/bob_smith/n/some-note',
    'note',
    { host: 'note.com', username: 'bob_smith', note: 'some-note', scheme: 'https' },
  ],
  ['https://note.mu/alice', 'user', { host: 'note.mu', username: 'alice', scheme: 'https' }],
  [
    'https://note.com/notemag/m/m7244518f06ae',
    'magazine',
    { host: 'note.com', username: 'notemag', magazine: 'm7244518f06ae', scheme: 'https' },
  ],
  ['https://note.com/hashtag/AI', 'hashtag', { host: 'note.com', tag: 'AI', scheme: 'https' }],
  ['https://note.com/tag/AI', 'hashtag', { host: 'note.com', tag: 'AI', scheme: 'https' }],
  ['https://note.com/', 'home', { host: 'note.com', scheme: 'https' }],
  ['https://note.com', 'home', { host: 'note.com', scheme: 'https' }],
  [
    'https://note.com/bob_smith/n/n1234567890ab',
    'note',
    { host: 'note.com', username: 'bob_smith', note: 'n1234567890ab', scheme: 'https' },
  ],
  [
    'https://note.com/alice/followings',
    'user',
    { host: 'note.com', username: 'alice', scheme: 'https' },
  ],
  ['https://note.com/rss', 'home', { scheme: 'https', host: 'note.com' }],
  ['https://note.mu/rss', 'home', { scheme: 'https', host: 'note.mu' }],
  ['https://note.com/alice/rss', 'user', { username: 'alice', scheme: 'https', host: 'note.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://note.com/notemag/M/m7244518f06ae',
    'magazine',
    { host: 'note.com', username: 'notemag', magazine: 'm7244518f06ae', scheme: 'https' },
  ],
  ['https://note.com/Hashtag/AI', 'hashtag', { host: 'note.com', tag: 'AI', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://note.com/robots.txt',
  'https://example.com/alice',
  'https://example.com',
]

describe('note', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(note, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(note.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://note.com/bob_smith/N/some-note'
    const page = note.readUrl(value)

    expect(page?.key).toBe('note')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(note, [value, key, params], true)
    })
  })
})
