import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { tickettailor } from './tickettailor.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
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

const refusedPlayerValues: Array<string> = [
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

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.tickettailor.com/all-tickets/rivalthereimaginingvalueactionlab/?ref=website_widget&#038;show_search_filter=true&#038;show_date_filter=true&#038;show_sort=true',
    'https://www.tickettailor.com/all-tickets/rivalthereimaginingvalueactionlab/?widget=true',
  ],
  [
    'https://tickettailor.com/all-tickets/aneti/',
    'https://www.tickettailor.com/all-tickets/aneti/?widget=true',
  ],
]

describe('tickettailor', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(tickettailor, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(tickettailor.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tickettailor, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(tickettailor, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tickettailor, [value, expected], true)
    })
  })
})
