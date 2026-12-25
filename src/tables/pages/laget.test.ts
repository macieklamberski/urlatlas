import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { laget } from './laget.js'

const pageCases: Array<PageCase> = [
  ['https://www.laget.se/ExempelIF', 'team', { team: 'ExempelIF', scheme: 'https' }],
  [
    'https://www.laget.se/ExempelIF-P14/News/1234567/Valkomna-till-traningen',
    'team',
    { team: 'ExempelIF-P14', scheme: 'https' },
  ],
  ['https://www.laget.se/EXEMPELIF_F12/', 'team', { team: 'EXEMPELIF_F12', scheme: 'https' }],
  [
    'https://bloggen.laget.se/exempelif',
    'platform',
    { label: 'bloggen', domain: 'laget.se', scheme: 'https' },
  ],
  ['https://api.laget.se/', 'platform', { label: 'api', domain: 'laget.se', scheme: 'https' }],
  [
    'https://g-content.laget.se/Public/Css/site-blessed-702adedac2.css',
    'asset',
    { label: 'g-content', domain: 'laget.se', scheme: 'https' },
  ],
  [
    'http://b-content.laget.se/Public/Frontend/index-c1d1486059.js',
    'asset',
    { label: 'b-content', domain: 'laget.se', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://laget.se/exempelif', 'team', { team: 'exempelif', scheme: 'https' }],
  [
    'https://laget.se/ExempelIF-P14/News/1234567/Valkomna-till-traningen',
    'team',
    { team: 'ExempelIF-P14', scheme: 'https' },
  ],
  ['https://www.laget.se/Price.html', 'platform', { scheme: 'https' }],
  ['https://www.laget.se/Search.html', 'platform', { scheme: 'https' }],
  ['https://www.laget.se/', 'platform', { scheme: 'https' }],
  ['http://laget.se/ExempelIF-P14/Home/NewsRss', 'team', { team: 'ExempelIF-P14', scheme: 'http' }],
  ['http://laget.se/ExempelIF/Home/NewsRss', 'team', { team: 'ExempelIF', scheme: 'http' }],
  [
    'https://www.exempelif.laget.se/exempelif',
    'platform',
    { label: 'exempelif', domain: 'laget.se', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/exempelif',
  'https://example.com/ExempelIF',
  'https://example.com/',
  'https://www.example.com/News/1234567/Valkomna-till-traningen',
  'http://example.com/News/1234567/Valkomna-till-traningen',
]

describe('laget', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(laget, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(laget.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(laget, [value, key, params], true)
    })
  })
})
