import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { presseportal } from './presseportal.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.presseportal.de/blaulicht/r/Aalen/30',
    'https://www.presseportal.de/blaulicht/r/Aalen',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/feuerwehr/30',
    'https://www.presseportal.de/blaulicht/d/feuerwehr',
  ],
  ['https://www.presseportal.de/nr/51593/bild', 'https://www.presseportal.de/nr/51593'],
  [
    'https://www.presseportal.de/nr/51593?langid=2',
    'https://www.presseportal.de/nr/51593?langid=2',
  ],
  [
    'https://www.presseportal.de/pm/51593/4905211/tom-tailor',
    'https://www.presseportal.de/pm/51593/4905211',
  ],
  [
    'https://www.presseportal.de/rss/dst_6313.rss2',
    'https://www.presseportal.de/blaulicht/nr/6313',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/polizei/l/bayern',
    'https://www.presseportal.de/blaulicht/l/bayern',
  ],
  ['https://www.presseportal.de/regional/Husby/30', 'https://www.presseportal.de/regional/Husby'],
  [
    'https://www.presseportal.ch/de/regional/Bern/30',
    'https://www.presseportal.ch/de/regional/Bern',
  ],
  ['https://www.presseportal.ch/de/rss/politik.rss2', 'https://www.presseportal.ch/de/t/politik'],
  ['https://www.presseportal.ch/fr/communiques', 'https://www.presseportal.ch/fr/'],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.presseportal.de/blaulicht/nr/6313',
    'office',
    { officeId: '6313', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/nr/6313/2',
    'office',
    { officeId: '6313', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/dienststelle_6313.rss2',
    'office',
    { officeId: '6313', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/dienststelle_6313.rss',
    'office',
    { officeId: '6313', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/dst_6313.rss2',
    'office',
    { officeId: '6313', scheme: 'https' },
  ],
  ['https://www.presseportal.de/rss/dst_6313.rss', 'office', { officeId: '6313', scheme: 'https' }],
  [
    'https://www.presseportal.de/blaulicht/pm/43553/6189288',
    'office',
    { officeId: '43553', releaseId: '6189288', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/pm/43553/6189288/polizei-stoppt-fahrer',
    'office',
    { officeId: '43553', releaseId: '6189288', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/r/Aalen',
    'police-region',
    { region: 'Aalen', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/r/Aalen/30',
    'police-region',
    { region: 'Aalen', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/polizei/r/Aalen.rss2',
    'police-region',
    { region: 'Aalen', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/l/bayern',
    'police-state',
    { state: 'bayern', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/l/bayern/30',
    'police-state',
    { state: 'bayern', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/d/polizei/l/bayern',
    'police-state',
    { service: 'polizei', state: 'bayern', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/d/feuerwehr',
    'police-service',
    { service: 'feuerwehr', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/blaulicht/d/feuerwehr/30',
    'police-service',
    { service: 'feuerwehr', scheme: 'https' },
  ],
  ['https://www.presseportal.de/blaulicht/', 'police', { scheme: 'https' }],
  ['https://www.presseportal.de/rss/polizei.rss2', 'police', { scheme: 'https' }],
  [
    'https://www.presseportal.de/rss/polizei/laender/2.rss2',
    'police',
    { state: '2', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/polizei/typ/3.rss2',
    'police',
    { service: '3', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/nr/51593',
    'newsroom',
    { host: 'www.presseportal.de', newsroomId: '51593', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/nr/51593?langid=2',
    'newsroom',
    { host: 'www.presseportal.de', newsroomId: '51593', langid: '2', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/nr/51593/bild',
    'newsroom',
    { host: 'www.presseportal.de', newsroomId: '51593', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/pm/51593/4905211',
    'newsroom',
    { host: 'www.presseportal.de', newsroomId: '51593', releaseId: '4905211', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/pm/51593/4905211/tom-tailor',
    'newsroom',
    { host: 'www.presseportal.de', newsroomId: '51593', releaseId: '4905211', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/pm_51593.rss2?langid=1',
    'newsroom',
    { host: 'www.presseportal.de', newsroomId: '51593', langid: '1', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/pm_51593.rss',
    'newsroom',
    { host: 'www.presseportal.de', newsroomId: '51593', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/en/nr/51593',
    'newsroom',
    { host: 'www.presseportal.de', language: 'en', newsroomId: '51593', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/en/nr/51593/video',
    'newsroom',
    { host: 'www.presseportal.de', language: 'en', newsroomId: '51593', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/de/pm/100008085/100944381',
    'newsroom',
    {
      host: 'www.presseportal.ch',
      language: 'de',
      newsroomId: '100008085',
      releaseId: '100944381',
      scheme: 'https',
    },
  ],
  [
    'https://www.presseportal.ch/de/pm/100008085/100944381/denner',
    'newsroom',
    {
      host: 'www.presseportal.ch',
      language: 'de',
      newsroomId: '100008085',
      releaseId: '100944381',
      scheme: 'https',
    },
  ],
  [
    'https://www.presseportal.de/en/rss/pm_51593.rss2',
    'newsroom',
    { host: 'www.presseportal.de', language: 'en', newsroomId: '51593', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/de/rss/pm_100008085.rss',
    'newsroom',
    { host: 'www.presseportal.ch', language: 'de', newsroomId: '100008085', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/st/YouTube',
    'topic',
    { host: 'www.presseportal.de', topic: 'YouTube', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/st/YouTube?langid=2',
    'topic',
    { host: 'www.presseportal.de', topic: 'YouTube', langid: '2', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/st/YouTube/30',
    'topic',
    { host: 'www.presseportal.de', topic: 'YouTube', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/st/YouTube.rss2',
    'topic',
    { host: 'www.presseportal.de', topic: 'YouTube', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/st/YouTube.rss',
    'topic',
    { host: 'www.presseportal.de', topic: 'YouTube', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/en/st/YouTube',
    'topic',
    { host: 'www.presseportal.de', language: 'en', topic: 'YouTube', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/en/st/YouTube/30',
    'topic',
    { host: 'www.presseportal.de', language: 'en', topic: 'YouTube', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/en/rss/st/YouTube.rss2',
    'topic',
    { host: 'www.presseportal.de', language: 'en', topic: 'YouTube', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/en/rss/st/YouTube.rss',
    'topic',
    { host: 'www.presseportal.de', language: 'en', topic: 'YouTube', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/r/Hamburg?langid=2',
    'region',
    { host: 'www.presseportal.de', region: 'Hamburg', langid: '2', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/r/Hamburg/30',
    'region',
    { host: 'www.presseportal.de', region: 'Hamburg', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/regional/Frankfurt%20am%20Main',
    'regional',
    { host: 'www.presseportal.de', region: 'Frankfurt am Main', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/regional/Husby/30',
    'regional',
    { host: 'www.presseportal.de', region: 'Husby', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/regional/Hamburg?langid=2',
    'regional',
    { host: 'www.presseportal.de', region: 'Hamburg', langid: '2', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/de/regional/Bern/30',
    'regional',
    { host: 'www.presseportal.ch', language: 'de', region: 'Bern', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/r/Hamburg.rss',
    'region',
    { host: 'www.presseportal.de', region: 'Hamburg', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/en/rss/r/Hamburg.rss',
    'region',
    { host: 'www.presseportal.de', language: 'en', region: 'Hamburg', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/pressemappe_51593.rss2',
    'newsroom',
    { host: 'www.presseportal.de', newsroomId: '51593', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/de/rss/pressemappe_100008085.rss2',
    'newsroom',
    { host: 'www.presseportal.ch', language: 'de', newsroomId: '100008085', scheme: 'https' },
  ],
  ['https://www.presseportal.de/rss/polizei.rss', 'police', { scheme: 'https' }],
  [
    'https://www.presseportal.de/rss/r/Hamburg.rss2',
    'region',
    { host: 'www.presseportal.de', region: 'Hamburg', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/r/Berne',
    'region',
    { host: 'www.presseportal.ch', language: 'fr', region: 'Berne', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/r/Berne/30',
    'region',
    { host: 'www.presseportal.ch', language: 'fr', region: 'Berne', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/de/regional/Bern',
    'regional',
    { host: 'www.presseportal.ch', language: 'de', region: 'Bern', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/rss/r/Berne.rss2',
    'region',
    { host: 'www.presseportal.ch', language: 'fr', region: 'Berne', scheme: 'https' },
  ],
  ['https://www.presseportal.de/', 'site', { host: 'www.presseportal.de', scheme: 'https' }],
  [
    'https://www.presseportal.de/pressemitteilungen',
    'site',
    { host: 'www.presseportal.de', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/presseportal.rss2',
    'site',
    { host: 'www.presseportal.de', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/presseportal.rss',
    'site',
    { host: 'www.presseportal.de', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/',
    'site',
    { host: 'www.presseportal.ch', language: 'fr', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/en/pressemitteilungen',
    'site',
    { host: 'www.presseportal.de', language: 'en', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/de/medienmitteilungen?langid=2',
    'site',
    { host: 'www.presseportal.ch', language: 'de', langid: '2', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/communiques/30',
    'site',
    { host: 'www.presseportal.ch', language: 'fr', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/de/rss/presseportal.rss2',
    'site',
    { host: 'www.presseportal.ch', language: 'de', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/de/rss/presseportal.rss',
    'site',
    { host: 'www.presseportal.ch', language: 'de', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/t/politik',
    'category',
    { host: 'www.presseportal.de', category: 'politik', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/t/politik/30',
    'category',
    { host: 'www.presseportal.de', category: 'politik', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/politik.rss2',
    'category',
    { host: 'www.presseportal.de', category: 'politik', scheme: 'https' },
  ],
  [
    'https://www.presseportal.de/rss/politik.rss',
    'category',
    { host: 'www.presseportal.de', category: 'politik', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/t/politique',
    'category',
    { host: 'www.presseportal.ch', language: 'fr', category: 'politique', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/t/politique/30',
    'category',
    { host: 'www.presseportal.ch', language: 'fr', category: 'politique', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/rss/politique.rss2',
    'category',
    { host: 'www.presseportal.ch', language: 'fr', category: 'politique', scheme: 'https' },
  ],
  [
    'https://www.presseportal.ch/fr/rss/politique.rss',
    'category',
    { host: 'www.presseportal.ch', language: 'fr', category: 'politique', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.presseportal.de/blaulicht', 'police', { scheme: 'https' }],
  [
    'https://www.presseportal.ch/de',
    'site',
    { host: 'www.presseportal.ch', language: 'de', scheme: 'https' },
  ],
  [
    'https://presseportal.de/nr/51593',
    'newsroom',
    { host: 'presseportal.de', newsroomId: '51593', scheme: 'https' },
  ],
]

describe('presseportal', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(presseportal, [value, key, params], false)
  })

  it('should return undefined for the list of topics', () => {
    const value = 'https://www.presseportal.de/st/'

    expect(presseportal.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for the list of police offices', () => {
    const value = 'https://www.presseportal.de/blaulicht/dienststellen'

    expect(presseportal.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a list of other releases', () => {
    const value = 'https://www.presseportal.de/trending/'

    expect(presseportal.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a newsroom with no number', () => {
    const value = 'https://www.presseportal.de/nr/example'

    expect(presseportal.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a police office with no number', () => {
    const value = 'https://www.presseportal.de/blaulicht/nr/example'

    expect(presseportal.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a release with no number', () => {
    const value = 'https://www.presseportal.de/pm/51593/example'

    expect(presseportal.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a newsroom in a language with no number', () => {
    const value = 'https://www.presseportal.de/nr/51593?langid=en'

    expect(presseportal.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(presseportal, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(presseportal.getMainUrl(value)).toBe(expected)
  })
})
