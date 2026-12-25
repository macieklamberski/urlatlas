import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { purot } from './purot.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.purot.net/examplewiki',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'https' },
  ],
  ['https://example.purot.net/', 'wiki', { wiki: 'example', domain: 'purot.net', scheme: 'https' }],
  [
    'https://example.purot.net/Examplewiki',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'https' },
  ],
  [
    'https://example.purot.net/profile/alice',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'https' },
  ],
  [
    'http://example.purot.net/profile/alice',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'http' },
  ],
  [
    'https://example.purot.net/changes/all?mode=rss',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.purot.net/',
  'https://purot.net/',
  'https://www.purot.net/',
  'https://example.com/',
  'https://example.com/examplewiki',
]

describe('purot', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(purot, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(purot.readUrl(value)).toBeUndefined()
  })
})
