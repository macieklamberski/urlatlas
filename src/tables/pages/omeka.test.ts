import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { omeka } from './omeka.js'

const assetPageCases: Array<PageCase> = [
  [
    'https://example.edu/biblioteca/plugins/ExhibitBuilder/views/public/css/exhibits.css',
    'asset',
    { scheme: 'https', host: 'example.edu', base: ['biblioteca'], plugin: 'ExhibitBuilder' },
  ],
  [
    'https://example.edu/plugins/Geolocation/views/shared/javascripts/map.js',
    'asset',
    { scheme: 'https', host: 'example.edu', plugin: 'Geolocation' },
  ],
  [
    'https://example.edu/archive/application/views/scripts/css/public.css',
    'asset',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/application/views/scripts/css/iconfonts.css',
    'asset',
    { scheme: 'https', host: 'example.edu' },
  ],
  [
    'https://example.edu/application/views/scripts/javascripts/globals.js',
    'asset',
    { scheme: 'https', host: 'example.edu' },
  ],
  [
    'https://example.edu/wp-content/plugins/gallery/views/public/style.css',
    'page',
    { scheme: 'https', host: 'example.edu' },
  ],
  [
    'https://example.edu/application/views/scripts/css/layout.css',
    'page',
    { scheme: 'https', host: 'example.edu' },
  ],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.edu/archive/items/show/12',
    'item',
    { scheme: 'https', host: 'example.edu', base: ['archive'], id: '12' },
  ],
  [
    'https://example.edu/archive/exhibits/show/maps/item/12',
    'item',
    { scheme: 'https', host: 'example.edu', base: ['archive'], exhibit: 'maps', id: '12' },
  ],
  [
    'https://example.edu/archive/items/browse/tag/Civil%20War',
    'tag',
    { scheme: 'https', host: 'example.edu', base: ['archive'], tag: 'Civil War' },
  ],
  [
    'https://example.edu/archive/items/browse?collection=3&page=2&sort_field=added&output=rss2',
    'browse',
    {
      scheme: 'https',
      host: 'example.edu',
      base: ['archive'],
      page: '2',
      output: 'rss2',
      query: { collection: '3', sort_field: 'added' },
    },
  ],
  [
    'https://example.edu/archive/items?tags=maps',
    'browse',
    { scheme: 'https', host: 'example.edu', base: ['archive'], query: { tags: 'maps' } },
  ],
  [
    'https://example.edu/archive/items/show/latest',
    'page',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/about',
    'page',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/exhibits/show/maps/item',
    'page',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/items/browse?tags=poes%C3%ADa',
    'browse',
    { scheme: 'https', host: 'example.edu', base: ['archive'], query: { tags: 'poesía' } },
  ],
  [
    'https://example.edu/archive/items/browse?tags=maps&submit_search=Search&page=2',
    'browse',
    {
      scheme: 'https',
      host: 'example.edu',
      base: ['archive'],
      page: '2',
      submit_search: 'Search',
      query: { tags: 'maps' },
    },
  ],
  [
    'https://example.edu/archive/collections/browse?tags=1931',
    'page',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/items/browse?advanced%5B0%5D%5Belement_id%5D=50&advanced%5B0%5D%5Btype%5D=contains&advanced%5B0%5D%5Bterms%5D=letter&submit_search=Search&page=2',
    'browse',
    {
      scheme: 'https',
      host: 'example.edu',
      base: ['archive'],
      page: '2',
      submit_search: 'Search',
      query: {
        'advanced[0][element_id]': '50',
        'advanced[0][type]': 'contains',
        'advanced[0][terms]': 'letter',
      },
    },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.edu/archive/items/show/12/',
    'item',
    { scheme: 'https', host: 'example.edu', base: ['archive'], id: '12' },
  ],
  [
    'https://example.edu/archive/Items/Browse/',
    'browse',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/items/browse?tags=maps&Submit_Search=Search&PAGE=2',
    'browse',
    {
      scheme: 'https',
      host: 'example.edu',
      base: ['archive'],
      page: '2',
      submit_search: 'Search',
      query: { tags: 'maps' },
    },
  ],
]

const refusedRootPageValues: Array<string> = [
  'https://example.edu/other/items/show/12',
  'not-a-url',
]

describe('omeka', () => {
  it.each(assetPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(omeka, [value, key, params], false, { isAnyHost: true })
  })

  it.each(rootPageCases)('should read %s under its root as the %s page', (value, key, params) => {
    expectRead(omeka, [value, key, params], false, { isAnyHost: true, base: '/archive' })
  })

  it.each(refusedRootPageValues)('should return undefined under the root for %s', (value) => {
    const options = {
      isAnyHost: true,
      base: '/archive',
    }

    expect(omeka.readUrl(value, options)).toBeUndefined()
  })

  it('should read an item page of a site on omeka.net', () => {
    const value = 'https://alice.omeka.net/items/show/3'
    const page: UrlMatch<string, UrlRow> | undefined = omeka.readUrl(value)
    const expected = {
      scheme: 'https',
      host: 'alice.omeka.net',
      id: '3',
    }

    expect(page?.values).toEqual(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeRootPageCases)(
      'should read %s under its root as the %s page',
      (value, key, params) => {
        expectRead(omeka, [value, key, params], true, { isAnyHost: true, base: '/archive' })
      },
    )
  })
})
