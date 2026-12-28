import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { libsyn } from './libsyn.js'

const pageCases: Array<PageCase> = [
  ['https://feeds.libsyn.com/12345', 'feed', { showId: '12345' }],
  ['https://sites.libsyn.com/12345/example-episode', 'site', { showId: '12345' }],
  [
    'https://myshow.libsyn.com/',
    'podcast',
    { slug: 'myshow', domain: 'libsyn.com', scheme: 'https' },
  ],
  ['https://alice.libsyn.com', 'podcast', { slug: 'alice', domain: 'libsyn.com', scheme: 'https' }],
  [
    'https://alice.libsyn.com/website',
    'podcast',
    { slug: 'alice', domain: 'libsyn.com', scheme: 'https' },
  ],
  ['https://feeds.libsyn.com/113039/rss', 'feed', { showId: '113039' }],
  ['https://feeds.libsyn.com/113039', 'feed', { showId: '113039' }],
  ['https://rss.libsyn.com/shows/45546/destinations/149503.xml', 'feed', { showId: '45546' }],
  [
    'http://alice.libsyn.com/website',
    'podcast',
    { slug: 'alice', domain: 'libsyn.com', scheme: 'http' },
  ],
  [
    'https://alice.libsyn.com/rss',
    'podcast',
    { slug: 'alice', domain: 'libsyn.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://feeds.libsyn.com/about',
  'https://sites.libsyn.com/about',
  'https://rss.libsyn.com/rss',
  'https://example.com/',
  'https://blog.example.libsyn.com',
  'https://libsyn.com',
  'https://www.libsyn.com',
  'https://example.com',
  'https://feeds.libsyn.com/something-non-numeric',
]

describe('libsyn', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(libsyn, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(libsyn.readUrl(value)).toBeUndefined()
  })
})
