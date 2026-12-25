import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { koha } from './koha.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=water&q=river&idx=kw',
    'search',
    { scheme: 'https', host: 'example.edu', query: { q: ['water', 'river'], idx: 'kw' } },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=water&count=20&offset=40&sort_by=title_az&format=rss',
    'search',
    {
      scheme: 'https',
      host: 'example.edu',
      count: '20',
      offset: '40',
      sort_by: 'title_az',
      format: 'rss',
      query: { q: 'water' },
    },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?limit=itype:BK',
    'search',
    { scheme: 'https', host: 'example.edu', query: { limit: 'itype:BK' } },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?Q=agua',
    'search',
    { scheme: 'https', host: 'example.edu', query: { Q: 'agua' } },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?idx=kw',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'search' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=&idx=kw',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'search' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'search' },
  ],
  [
    'https://example.org/opac/cgi-bin/koha/opac-shelves.pl?op=view&shelfnumber=12',
    'list',
    { scheme: 'https', host: 'example.org', base: ['opac'], op: 'view', shelfNumber: '12' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-shelves.pl?shelfnumber=favourites',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'shelves' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-showreviews.pl',
    'comments',
    { scheme: 'https', host: 'example.edu' },
  ],
  [
    'http://example.edu/cgi-bin/koha/opac-detail.pl?biblionumber=7',
    'opac',
    { scheme: 'http', host: 'example.edu', script: 'detail', recordId: '7' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-shelves.pl?op=list&public=1',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'shelves' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=water&COUNT=20&Offset=20&SORT_BY=title_az&Format=rss',
    'search',
    {
      scheme: 'https',
      host: 'example.edu',
      count: '20',
      offset: '20',
      sort_by: 'title_az',
      format: 'rss',
      query: { q: 'water' },
    },
  ],
  [
    'https://example.edu//cgi-bin/koha/opac-search.pl?q=water',
    'search',
    { scheme: 'https', host: 'example.edu', query: { q: 'water' } },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.edu/cgi-bin/koha/mainpage.pl',
  'https://example.edu/opac-main.pl',
]

describe('koha', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/cgi-bin/koha/opac-shelves.pl?ShelfNumber=12'
    const options = { base: [] }
    const page = koha.readUrl(value, options)

    expect(page?.key).toBe('list')
    expect(page?.isLenientMatch).toBe(true)
  })

  it('should read a search that names its order twice as a catalog page', () => {
    const value =
      'https://example.org/cgi-bin/koha/opac-search.pl?q=water&sort_by=relevance&sort_by=title_az'
    const page = koha.readUrl(value, { isAnyHost: true })

    expect(page?.key).toBe('opac')
  })

  it('should keep the terms of a search that names its order twice in its main URL', () => {
    const value =
      'https://example.org/cgi-bin/koha/opac-search.pl?q=water&sort_by=relevance&sort_by=title_az'

    expect(koha.getMainUrl(value, { isAnyHost: true })).toBe(value)
  })

  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(koha, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedAnyHostPageValues)('should return undefined on any host for %s', (value) => {
    const options = { isAnyHost: true }

    expect(koha.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s on any host as the %s page',
      (value, key, params) => {
        expectRead(koha, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
