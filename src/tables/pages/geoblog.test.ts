import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { geoblog } from './geoblog.js'

const pageCases: Array<PageCase> = [
  [
    'http://alice.geoblog.pl/podroz/12345/majorka-2024',
    'trip',
    { host: 'alice.geoblog.pl', tripId: '12345', scheme: 'http' },
  ],
  [
    'http://alice.geoblog.pl/podroz/12345',
    'trip',
    { host: 'alice.geoblog.pl', tripId: '12345', scheme: 'http' },
  ],
  [
    'http://alice.geoblog.pl/wpis/67890/na-plazy',
    'entry',
    { host: 'alice.geoblog.pl', entryId: '67890', scheme: 'http' },
  ],
  [
    'https://alice.geoblog.pl/podroz/12345/majorka-2024',
    'trip',
    { host: 'alice.geoblog.pl', tripId: '12345', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'http://www.alice.geoblog.pl/podroz/12345/majorka-2024',
  'http://alice.geoblog.pl/',
  'http://alice.geoblog.pl/podroze',
  'http://alice.geoblog.pl/podroz/rss/12345.xml',
  'http://alice.geoblog.pl/podroz/kml/12345.kml',
  'http://alice.geoblog.pl/wpis/na-plazy',
  'http://www.geoblog.pl/podroz/12345/majorka-2024',
  'http://geoblog.pl/podroz/12345/majorka-2024',
  'https://example.com/podroz/12345/majorka-2024',
  'https://example.com/podroz/12345/x',
]

describe('geoblog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(geoblog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(geoblog.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'http://alice.geoblog.pl/Podroz/12345'
    const page = geoblog.readUrl(value)

    expect(page?.key).toBe('trip')
    expect(page?.isLenientMatch).toBe(true)
  })
})
