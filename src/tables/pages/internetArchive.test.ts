import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectSchemeRead } from '../../platforms/cases.js'
import { internetArchive } from './internetArchive.js'

const pageCases: Array<PageCase> = [
  ['https://archive.org/details/oldtimeradio', 'collection', { collection: 'oldtimeradio' }],
  [
    'https://archive.org/details/oldtimeradio?tab=about',
    'collection',
    { collection: 'oldtimeradio' },
  ],
  ['https://archive.org/details/@alice', 'account', { user: 'alice' }],
  ['https://archive.org/details/@alice/uploads', 'account', { user: 'alice' }],
  ['https://archive.org/search?query=apollo', 'search', { query: 'apollo' }],
  [
    'https://archive.org/search?query=apollo&sin=TXT',
    'textSearch',
    { query: 'apollo', sin: 'TXT' },
  ],
  ['https://archive.org/details/gd1977-05-08', 'collection', { collection: 'gd1977-05-08' }],
  ['https://archive.org/details/GratefulDead', 'collection', { collection: 'GratefulDead' }],
  ['https://archive.org/details/@', 'collection', { collection: '@' }],
  [
    'https://archive.org/search?query=creator%3A%22Elf+Eldridge+and+Aimee+Whitcroft%22',
    'search',
    { query: 'creator:"Elf Eldridge and Aimee Whitcroft"' },
  ],
  [
    'https://archive.org/search?query=subject%3AEqualizing-X-Distort',
    'search',
    { query: 'subject:Equalizing-X-Distort' },
  ],
  ['https://archive.org/search?query=apollo+11', 'search', { query: 'apollo 11' }],
  [
    'https://cors.archive.org/details/oldtimeradio',
    'collection',
    { host: 'cors.archive.org', collection: 'oldtimeradio' },
  ],
  [
    'https://web1.archive.org/details/oldtimeradio',
    'collection',
    { host: 'web1.archive.org', collection: 'oldtimeradio' },
  ],
  [
    'https://feeds.archive.org/details/oldtimeradio',
    'collection',
    { host: 'feeds.archive.org', collection: 'oldtimeradio' },
  ],
  [
    'https://webdev.archive.org/details/oldtimeradio',
    'collection',
    { host: 'webdev.archive.org', collection: 'oldtimeradio' },
  ],
  [
    'https://recall.archive.org/details/oldtimeradio',
    'collection',
    { host: 'recall.archive.org', collection: 'oldtimeradio' },
  ],
  [
    'https://movie0.archive.org/details/oldtimeradio',
    'collection',
    { host: 'movie0.archive.org', collection: 'oldtimeradio' },
  ],
  [
    'https://cors.archive.org/details/@alice/uploads',
    'account',
    { host: 'cors.archive.org', user: 'alice' },
  ],
  [
    'https://cors.archive.org/search?query=apollo',
    'search',
    { host: 'cors.archive.org', query: 'apollo' },
  ],
  [
    'https://cors.archive.org/search?query=apollo&sin=TXT',
    'textSearch',
    { host: 'cors.archive.org', query: 'apollo', sin: 'TXT' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://archive.org/details/oldtimeradio/', 'collection', { collection: 'oldtimeradio' }],
  ['https://www.archive.org/details/oldtimeradio', 'collection', { collection: 'oldtimeradio' }],
  ['https://archive.org/Details/oldtimeradio', 'collection', { collection: 'oldtimeradio' }],
  ['https://archive.org/Search?query=apollo', 'search', { query: 'apollo' }],
]

const refusedPageValues: Array<string> = [
  'https://archive.org/details/oldtimeradio/some-file',
  'https://archive.org/details/',
  'https://archive.org/',
  'https://example.com/details/oldtimeradio',
  'https://archive.org/search?query=',
  'https://archive.org/search',
  'https://archive.org/searchable?query=apollo',
  'https://cors.archive.org/services/collection-rss.php?collection=Film_Noir',
  'http://archive.org/services/collection-rss.php?mediatype=audio',
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://cors.archive.org/details/oldtimeradio', 'https://archive.org/details/oldtimeradio'],
  ['http://feeds.archive.org/details/@alice', 'http://archive.org/details/@alice'],
]

describe('internetArchive', () => {
  it.each(pageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(internetArchive, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(internetArchive, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(internetArchive.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://archive.org/Details/oldtimeradio'
    const page = internetArchive.readUrl(value)

    expect(page?.key).toBe('collection')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(internetArchive, [value, key, params], true)
    })
  })
})
