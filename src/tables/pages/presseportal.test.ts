import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { presseportal } from './presseportal.js'

const pageCases: Array<PageCase> = [
  ['https://www.presseportal.de/blaulicht/nr/6313', 'office', { officeId: '6313' }],
  ['https://www.presseportal.de/blaulicht/nr/6313/30', 'office', { officeId: '6313' }],
  [
    'https://www.presseportal.de/blaulicht/pm/6313/5',
    'office',
    { officeId: '6313', releaseId: '5' },
  ],
  ['https://www.presseportal.de/rss/dienststelle_6313.rss2', 'office', { officeId: '6313' }],
  ['https://www.presseportal.de/rss/dienststelle_6313.rss', 'office', { officeId: '6313' }],
  ['https://www.presseportal.de/rss/dst_6313.rss2', 'office', { officeId: '6313' }],
  ['https://www.presseportal.de/blaulicht/r/Aalen', 'police-region', { region: 'Aalen' }],
  ['https://www.presseportal.de/rss/polizei/r/Aalen.rss2', 'police-region', { region: 'Aalen' }],
  ['https://www.presseportal.de/blaulicht/l/bayern', 'police-state', { state: 'bayern' }],
  [
    'https://www.presseportal.de/blaulicht/d/polizei/l/bayern',
    'police-state',
    { service: 'polizei', state: 'bayern' },
  ],
  ['https://www.presseportal.de/blaulicht/d/feuerwehr', 'police-service', { service: 'feuerwehr' }],
  ['https://www.presseportal.de/blaulicht/', 'police', {}],
  ['https://www.presseportal.de/rss/polizei.rss2', 'police', {}],
  ['https://www.presseportal.de/rss/polizei/laender/2.rss2', 'police', { state: '2' }],
  ['https://www.presseportal.de/rss/polizei/typ/3.rss2', 'police', { service: '3' }],
  ['https://www.presseportal.de/pm/6694/5', 'newsroom', { newsroomId: '6694', releaseId: '5' }],
  [
    'https://www.presseportal.de/en/pm/6694/5',
    'english-newsroom',
    { newsroomId: '6694', releaseId: '5' },
  ],
  ['https://www.presseportal.de/en/nr/6694?langid=1', 'newsroom', { newsroomId: '6694' }],
  ['https://www.presseportal.de/r/Hamburg', 'region', { region: 'Hamburg' }],
  ['https://www.presseportal.de/rss/r/Hamburg.rss2', 'region', { region: 'Hamburg' }],
  ['https://www.presseportal.de/rss/politik.rss2', 'site', { category: 'politik' }],
  ['https://www.presseportal.de/nr/6694', 'newsroom', { newsroomId: '6694' }],
  ['https://www.presseportal.de/en/nr/6694', 'english-newsroom', { newsroomId: '6694' }],
  ['https://www.presseportal.de/rss/pm_6694.rss2', 'newsroom', { newsroomId: '6694' }],
  ['https://www.presseportal.de/rss/pm_6694.rss2?langid=1', 'newsroom', { newsroomId: '6694' }],
  ['https://www.presseportal.de/en/rss/pm_6694.rss2?langid=1', 'newsroom', { newsroomId: '6694' }],
  ['https://www.presseportal.de/rss/pm_6694.rss', 'newsroom', { newsroomId: '6694' }],
  ['https://www.presseportal.de/en/rss/pm_6694.rss2', 'english-newsroom', { newsroomId: '6694' }],
  [
    'https://www.presseportal.de/rss/pm_6694.rss2?langid=2',
    'english-newsroom',
    { newsroomId: '6694' },
  ],
  ['https://www.presseportal.de/st/Medien', 'topic', { topic: 'Medien' }],
  ['https://www.presseportal.de/en/st/Medien', 'english-topic', { topic: 'Medien' }],
  ['https://www.presseportal.de/rss/st/Medien.rss2', 'topic', { topic: 'Medien' }],
  ['https://www.presseportal.de/rss/st/Medien.rss2?langid=1', 'topic', { topic: 'Medien' }],
  ['https://www.presseportal.de/en/rss/st/Medien.rss2?langid=1', 'topic', { topic: 'Medien' }],
  ['https://www.presseportal.de/rss/st/Medien.rss', 'topic', { topic: 'Medien' }],
  ['https://www.presseportal.de/en/rss/st/Medien.rss2', 'english-topic', { topic: 'Medien' }],
  ['https://www.presseportal.de/rss/st/Medien.rss2?langid=2', 'english-topic', { topic: 'Medien' }],
  ['https://www.presseportal.de/', 'site', {}],
  ['https://www.presseportal.de/en/', 'english-site', {}],
  ['https://www.presseportal.de/rss/presseportal.rss2', 'site', {}],
  ['https://www.presseportal.de/rss/presseportal.rss2?langid=1', 'site', {}],
  ['https://www.presseportal.de/en/rss/presseportal.rss2?langid=1', 'site', {}],
  ['https://www.presseportal.de/rss/presseportal.rss', 'site', {}],
  ['https://www.presseportal.de/en/rss/presseportal.rss2', 'english-site', {}],
  ['https://www.presseportal.de/rss/presseportal.rss2?langid=2', 'english-site', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://presseportal.de/nr/6694', 'newsroom', { newsroomId: '6694' }],
  ['https://www.presseportal.de/blaulicht', 'police', {}],
  ['https://www.presseportal.de/nr/6694/', 'newsroom', { newsroomId: '6694' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.presseportal.de/rss/pm_6694.rss2', 'https://www.presseportal.de/nr/6694'],
  ['https://www.presseportal.de/en/rss/pm_6694.rss2', 'https://www.presseportal.de/en/nr/6694'],
  [
    'https://www.presseportal.de/rss/polizei/laender/2.rss2',
    'https://www.presseportal.de/blaulicht/',
  ],
  ['https://www.presseportal.de/nr/6694/30', 'https://www.presseportal.de/nr/6694'],
  ['https://www.presseportal.de/en/nr/6694/30', 'https://www.presseportal.de/en/nr/6694'],
  [
    'https://www.presseportal.de/blaulicht/nr/6313/30',
    'https://www.presseportal.de/blaulicht/nr/6313',
  ],
  [
    'https://www.presseportal.de/blaulicht/r/Aalen/30',
    'https://www.presseportal.de/blaulicht/r/Aalen',
  ],
  [
    'https://www.presseportal.de/blaulicht/l/bayern/30',
    'https://www.presseportal.de/blaulicht/l/bayern',
  ],
  [
    'https://www.presseportal.de/blaulicht/d/zoll/30',
    'https://www.presseportal.de/blaulicht/d/zoll',
  ],
  ['https://www.presseportal.de/st/Medien/30', 'https://www.presseportal.de/st/Medien'],
  ['https://www.presseportal.de/rss/st/Medien.rss2', 'https://www.presseportal.de/st/Medien'],
  ['https://www.presseportal.de/en/st/Medien/30', 'https://www.presseportal.de/en/st/Medien'],
  ['https://www.presseportal.de/r/Hamburg/30', 'https://www.presseportal.de/r/Hamburg'],
  ['https://www.presseportal.de/en/rss/presseportal.rss2?langid=1', 'https://www.presseportal.de/'],
  ['https://www.presseportal.de/rss/presseportal.rss2', 'https://www.presseportal.de/'],
]

const refusedPageValues: Array<string> = [
  'https://www.presseportal.de/feeds',
  'https://www.presseportal.de/rss/example.rss2',
  'https://example.com/nr/6694',
]

describe('presseportal', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(presseportal, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(presseportal.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(presseportal.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(presseportal, [value, key, params], true)
    })
  })
})
