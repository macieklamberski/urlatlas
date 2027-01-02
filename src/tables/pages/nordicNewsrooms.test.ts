import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { nordicNewsrooms } from './nordicNewsrooms.js'

const pageCases: Array<PageCase> = [
  ['https://www.sttinfo.fi/', 'home', { host: 'www.sttinfo.fi' }],
  ['https://www.sttinfo.fi/uutishuone/1624', 'newsroom', { publisherId: '1624' }],
  [
    'https://www.sttinfo.fi/uutishuone/1624/suomen-yrittajat/r',
    'newsroom',
    { publisherId: '1624' },
  ],
  ['https://www.sttinfo.fi/pressroom/1624/suomen-yrittajat', 'newsroom', { publisherId: '1624' }],
  ['https://www.sttinfo.fi/pressroom/latest?publisherId=1624', 'newsroom', { publisherId: '1624' }],
  [
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
    'newsroom',
    { publisherId: '1624' },
  ],
  [
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624&lang=en',
    'newsroom',
    { publisherId: '1624', lang: 'en' },
  ],
  [
    'https://www.sttinfo.fi/pressroom/latest?publisherId=1624&lang=en',
    'newsroom',
    { publisherId: '1624', lang: 'en' },
  ],
  [
    'https://www.sttinfo.fi/rss/announcements/latest?publisherId=1624&lang=en',
    'newsroom',
    { publisherId: '1624', lang: 'en' },
  ],
  ['https://kommunikasjon.ntb.no/', 'home', { host: 'kommunikasjon.ntb.no' }],
  [
    'https://kommunikasjon.ntb.no/presserom/1624',
    'newsroom',
    { host: 'kommunikasjon.ntb.no', publisherId: '1624' },
  ],
  [
    'https://kommunikasjon.ntb.no/presserom/1624/suomen-yrittajat/r',
    'newsroom',
    { host: 'kommunikasjon.ntb.no', publisherId: '1624' },
  ],
  [
    'https://kommunikasjon.ntb.no/pressroom/1624/suomen-yrittajat',
    'newsroom',
    { host: 'kommunikasjon.ntb.no', publisherId: '1624' },
  ],
  [
    'https://kommunikasjon.ntb.no/pressroom/latest?publisherId=1624',
    'newsroom',
    { host: 'kommunikasjon.ntb.no', publisherId: '1624' },
  ],
  [
    'https://kommunikasjon.ntb.no/rss/releases/latest?publisherId=1624',
    'newsroom',
    { host: 'kommunikasjon.ntb.no', publisherId: '1624' },
  ],
  [
    'https://kommunikasjon.ntb.no/rss/releases/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'kommunikasjon.ntb.no', publisherId: '1624', lang: 'en' },
  ],
  [
    'https://kommunikasjon.ntb.no/pressroom/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'kommunikasjon.ntb.no', publisherId: '1624', lang: 'en' },
  ],
  [
    'https://kommunikasjon.ntb.no/rss/announcements/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'kommunikasjon.ntb.no', publisherId: '1624', lang: 'en' },
  ],
  ['https://via.ritzau.dk/', 'home', { host: 'via.ritzau.dk' }],
  [
    'https://via.ritzau.dk/nyhedsrum/1624',
    'newsroom',
    { host: 'via.ritzau.dk', publisherId: '1624' },
  ],
  [
    'https://via.ritzau.dk/nyhedsrum/1624/suomen-yrittajat/r',
    'newsroom',
    { host: 'via.ritzau.dk', publisherId: '1624' },
  ],
  [
    'https://via.ritzau.dk/pressroom/1624/suomen-yrittajat',
    'newsroom',
    { host: 'via.ritzau.dk', publisherId: '1624' },
  ],
  [
    'https://via.ritzau.dk/pressroom/latest?publisherId=1624',
    'newsroom',
    { host: 'via.ritzau.dk', publisherId: '1624' },
  ],
  [
    'https://via.ritzau.dk/rss/releases/latest?publisherId=1624',
    'newsroom',
    { host: 'via.ritzau.dk', publisherId: '1624' },
  ],
  [
    'https://via.ritzau.dk/rss/releases/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'via.ritzau.dk', publisherId: '1624', lang: 'en' },
  ],
  [
    'https://via.ritzau.dk/pressroom/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'via.ritzau.dk', publisherId: '1624', lang: 'en' },
  ],
  [
    'https://via.ritzau.dk/rss/announcements/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'via.ritzau.dk', publisherId: '1624', lang: 'en' },
  ],
  ['https://via.tt.se/', 'home', { host: 'via.tt.se' }],
  ['https://via.tt.se/pressrum/1624', 'newsroom', { host: 'via.tt.se', publisherId: '1624' }],
  [
    'https://via.tt.se/pressrum/1624/suomen-yrittajat/r',
    'newsroom',
    { host: 'via.tt.se', publisherId: '1624' },
  ],
  [
    'https://via.tt.se/pressroom/1624/suomen-yrittajat',
    'newsroom',
    { host: 'via.tt.se', publisherId: '1624' },
  ],
  [
    'https://via.tt.se/pressroom/latest?publisherId=1624',
    'newsroom',
    { host: 'via.tt.se', publisherId: '1624' },
  ],
  [
    'https://via.tt.se/rss/releases/latest?publisherId=1624',
    'newsroom',
    { host: 'via.tt.se', publisherId: '1624' },
  ],
  [
    'https://via.tt.se/rss/releases/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'via.tt.se', publisherId: '1624', lang: 'en' },
  ],
  [
    'https://via.tt.se/pressroom/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'via.tt.se', publisherId: '1624', lang: 'en' },
  ],
  [
    'https://via.tt.se/rss/announcements/latest?publisherId=1624&lang=en',
    'newsroom',
    { host: 'via.tt.se', publisherId: '1624', lang: 'en' },
  ],
  [
    'https://www.sttinfo.fi/tiedote/72620996/tyoolobarometri?publisherId=1624&lang=fi',
    'release',
    {
      host: 'www.sttinfo.fi',
      section: 'tiedote',
      releaseId: '72620996',
      slug: 'tyoolobarometri',
      publisherId: '1624',
      lang: 'fi',
    },
  ],
  [
    'https://kommunikasjon.ntb.no/pressemelding/19190298/jubler?publisherId=17848594',
    'release',
    {
      host: 'kommunikasjon.ntb.no',
      section: 'pressemelding',
      releaseId: '19190298',
      slug: 'jubler',
      publisherId: '17848594',
    },
  ],
  [
    'https://via.ritzau.dk/pressemeddelelse/15377914/nytarstale?publisherId=90363',
    'release',
    {
      host: 'via.ritzau.dk',
      section: 'pressemeddelelse',
      releaseId: '15377914',
      slug: 'nytarstale',
      publisherId: '90363',
    },
  ],
  [
    'https://via.tt.se/pressmeddelande/4705186/ny-singel?publisherId=3237313',
    'release',
    {
      host: 'via.tt.se',
      section: 'pressmeddelande',
      releaseId: '4705186',
      slug: 'ny-singel',
      publisherId: '3237313',
    },
  ],
  ['https://www.sttinfo.fi/rss/releases/latest', 'home', { host: 'www.sttinfo.fi' }],
  ['https://www.sttinfo.fi/rss/announcements/latest', 'home', { host: 'www.sttinfo.fi' }],
  [
    'https://www.sttinfo.fi/rss/releases/latest?lang=sv',
    'home',
    { host: 'www.sttinfo.fi', lang: 'sv' },
  ],
  [
    'https://www.sttinfo.fi/rss/announcements/latest?lang=fi',
    'home',
    { host: 'www.sttinfo.fi', lang: 'fi' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://sttinfo.fi/uutishuone/1624', 'newsroom', { publisherId: '1624' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
    'https://www.sttinfo.fi/uutishuone/1624',
  ],
  [
    'https://kommunikasjon.ntb.no/rss/releases/latest?publisherId=1624',
    'https://kommunikasjon.ntb.no/presserom/1624',
  ],
  [
    'https://via.ritzau.dk/rss/releases/latest?publisherId=1624',
    'https://via.ritzau.dk/nyhedsrum/1624',
  ],
  ['https://via.tt.se/rss/releases/latest?publisherId=1624', 'https://via.tt.se/pressrum/1624'],
  ['https://via.tt.se/pressroom/1624/suomen-yrittajat', 'https://via.tt.se/pressrum/1624'],
  [
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624&lang=sv',
    'https://www.sttinfo.fi/uutishuone/1624',
  ],
  ['https://www.sttinfo.fi/rss/announcements/latest?lang=fi', 'https://www.sttinfo.fi/'],
  [
    'https://sttinfo.fi/pressroom/latest?publisherId=1624',
    'https://www.sttinfo.fi/uutishuone/1624',
  ],
]

describe('nordicNewsrooms', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(nordicNewsrooms, [value, key, params], false)
  })

  it('should return undefined for the newsroom redirect with no publisher', () => {
    const value = 'https://www.sttinfo.fi/pressroom/latest'

    expect(nordicNewsrooms.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a page of another section', () => {
    const value = 'https://www.sttinfo.fi/haku/72620996/tyoolobarometri?publisherId=1624'

    expect(nordicNewsrooms.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a newsroom under the word of another site', () => {
    const value = 'https://www.sttinfo.fi/pressrum/1624'

    expect(nordicNewsrooms.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(nordicNewsrooms, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(nordicNewsrooms.getMainUrl(value)).toBe(expected)
  })
})
