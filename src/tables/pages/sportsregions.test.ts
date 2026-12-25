import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { sportsregions } from './sportsregions.js'

const pageCases: Array<PageCase> = [
  [
    'https://example-club.sportsregions.fr/',
    'club',
    { scheme: 'https', club: 'example-club', domain: 'sportsregions.fr' },
  ],
  [
    'http://example-club.sportsregions.fr/saison-2026-2027/actualites-du-club/a-1',
    'club',
    { scheme: 'http', club: 'example-club', domain: 'sportsregions.fr' },
  ],
  ['https://sportsregions.fr/', 'portal', { scheme: 'https', host: 'sportsregions.fr' }],
  [
    'https://www.sportsregions.fr/signaler-un-contenu-inapproprie',
    'portal',
    { scheme: 'https', host: 'www.sportsregions.fr' },
  ],
  [
    'https://a.b.sportsregions.fr/evenements?type_id=1',
    'portal',
    { scheme: 'https', host: 'a.b.sportsregions.fr' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/evenements?type_id=1']

// The events page of a club is read under the club's origin, on its own domain too.
const eventsPageCases: Array<PageCase> = [
  [
    'https://example-club.sportsregions.fr/evenements?type_id=1&groupe_id=12345',
    'filtered-events',
    { scheme: 'https', host: 'example-club.sportsregions.fr', typeId: '1', groupId: '12345' },
  ],
  [
    'https://example-club.sportsregions.fr/evenements?groupe_id=12345',
    'filtered-events',
    { scheme: 'https', host: 'example-club.sportsregions.fr', groupId: '12345' },
  ],
]

const edgeEventsPageCases: Array<PageCase> = [
  [
    'http://example.com/evenements/?type_id=2',
    'filtered-events',
    { scheme: 'http', host: 'example.com', typeId: '2' },
  ],
  [
    'https://example.com/Evenements?type_id=abc&groupe_id=5',
    'filtered-events',
    { groupId: '5', scheme: 'https', host: 'example.com' },
  ],
]

const refusedEventsPageValues: Array<string> = [
  'https://example-club.sportsregions.fr/',
  'https://example-club.sportsregions.fr/evenements',
  'https://example-club.sportsregions.fr/evenements?type_evenement_id=1',
  'https://example-club.sportsregions.fr/evenements?type_id=abc',
  'https://example.com/club/evenements?type_id=1',
]

describe('sportsregions', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(sportsregions, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(sportsregions.readUrl(value)).toBeUndefined()
  })

  it.each(eventsPageCases)(
    'should read %s as the %s page under its origin',
    (value, key, params) => {
      expectRead(sportsregions, [value, key, params], false, { base: [] })
    },
  )

  it.each(refusedEventsPageValues)('should return undefined for %s under its origin', (value) => {
    const options = { base: [] }

    expect(sportsregions.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example-club.sportsregions.fr/Evenements?type_id=1&groupe_id=12345'
    const page = sportsregions.readUrl(value)

    expect(page?.key).toBe('filtered-events')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeEventsPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(sportsregions, [value, key, params], true, { base: [] })
      },
    )
  })
})
