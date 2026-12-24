import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tickettailor } from './tickettailor.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.tickettailor.com/all-tickets/aneti/?widget=true', 'boxOffice', { box: 'aneti' }],
  [
    'https://www.tickettailor.com/all-tickets/rivalthereimaginingvalueactionlab/?ref=website_widget',
    'boxOffice',
    { box: 'rivalthereimaginingvalueactionlab' },
  ],
  [
    'https://www.tickettailor.com/events/aneti/2443115/select-date?ref=website_widget',
    'event',
    { box: 'aneti', eventId: '2443115' },
  ],
  [
    'https://www.tickettailor.com/events/witneyconservativesassociation/2143010/select-date',
    'event',
    { box: 'witneyconservativesassociation', eventId: '2143010' },
  ],
  [
    'https://www.tickettailor.com/events/aneti/2443115',
    'event',
    { box: 'aneti', eventId: '2443115' },
  ],
  [
    'https://www.tickettailor.com/checkout/new-session/id/8625469/chk/410ded8446b6a1390609c46a1bbf7462/?widget=true',
    'checkout',
    { eventId: '8625469', checksum: '410ded8446b6a1390609c46a1bbf7462' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.tickettailor.com/all-tickets/aneti?widget=true', 'boxOffice', { box: 'aneti' }],
  ['https://tickettailor.com/all-tickets/aneti/', 'boxOffice', { box: 'aneti' }],
  [
    'https://www.tickettailor.com/events/aneti/2443115/select-date/?widget=true',
    'event',
    { box: 'aneti', eventId: '2443115' },
  ],
  [
    'https://www.tickettailor.com/checkout/new-session/id/8625469/chk/410ded8446b6a1390609c46a1bbf7462/?ref=website_widget&#038;show_event_filter=false',
    'checkout',
    { eventId: '8625469', checksum: '410ded8446b6a1390609c46a1bbf7462' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.tickettailor.com',
  'https://www.tickettailor.com/all-tickets/',
  'https://www.tickettailor.com/events/aneti/',
  'https://www.tickettailor.com/notaroute/aneti/',
  'https://www.tickettailor.com/checkout/new-session/id/8625469/chk/',
  'https://www.tickettailor.com/checkout/new-session/id/8625469/sum/410ded84',
  'https://www.tickettailor.com/checkout/new-session/key/8625469/chk/410ded84',
  'https://www.tickettailor.com/checkout/view-cart/id/8625469/chk/410ded84',
  'https://cdn.tickettailor.com/js/widgets/min/widget.js',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.tickettailor.com/all-tickets/aneti/?ref=website_widget',
    'https://www.tickettailor.com/all-tickets/aneti/?widget=true',
  ],
  [
    'https://www.tickettailor.com/events/aneti/2443115/select-date?ref=website_widget',
    'https://www.tickettailor.com/events/aneti/2443115/select-date?widget=true',
  ],
  [
    'https://www.tickettailor.com/events/aneti/2443115',
    'https://www.tickettailor.com/events/aneti/2443115?widget=true',
  ],
  [
    'https://www.tickettailor.com/checkout/new-session/id/8625469/chk/410ded8446b6a1390609c46a1bbf7462/',
    'https://www.tickettailor.com/checkout/new-session/id/8625469/chk/410ded8446b6a1390609c46a1bbf7462/?widget=true',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.tickettailor.com/all-tickets/rivalthereimaginingvalueactionlab/?ref=website_widget&#038;show_search_filter=true&#038;show_date_filter=true&#038;show_sort=true',
    'https://www.tickettailor.com/all-tickets/rivalthereimaginingvalueactionlab/?widget=true',
  ],
  [
    'https://tickettailor.com/all-tickets/aneti/',
    'https://www.tickettailor.com/all-tickets/aneti/?widget=true',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.tickettailor.com/all-tickets/mybox/?widget=true',
    'https://www.tickettailor.com/all-tickets/mybox/',
  ],
  [
    'https://www.tickettailor.com/events/aneti/2443115/select-date?widget=true',
    'https://www.tickettailor.com/events/aneti/2443115/select-date',
  ],
  [
    'https://www.tickettailor.com/events/mybox/123456?widget=true',
    'https://www.tickettailor.com/events/mybox/123456',
  ],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.tickettailor.com/events/box/123?widget=true',
    'https://www.tickettailor.com/events/box/123?widget=true',
  ],
]

describe('tickettailor', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(tickettailor, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(tickettailor.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tickettailor, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(tickettailor.getPageUrl(value)).toBe(expected)
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = tickettailor.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && tickettailor.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(tickettailor, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tickettailor, [value, expected], true)
    })
  })
})
