import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ourairports } from './ourairports.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://ourairports.com/airports/CYEG/flights.html', 'https://ourairports.com/airports/CYEG/'],
  [
    'https://ourairports.com/members/AlanM70/airports.html',
    'https://ourairports.com/members/AlanM70/',
  ],
  [
    'https://ourairports.com/countries/CA/AB/comments.html',
    'https://ourairports.com/countries/CA/AB/',
  ],
  [
    'https://ourairports.com/countries/CA/problem-reports.html',
    'https://ourairports.com/countries/CA/',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://ourairports.com/airports/CYEG/', 'airport', { airport: 'CYEG' }],
  ['https://ourairports.com/airports/CYEG/flights.html', 'airport', { airport: 'CYEG' }],
  ['https://ourairports.com/members/AlanM70/', 'member', { member: 'AlanM70' }],
  ['https://ourairports.com/members/AlanM70/airports.html', 'member', { member: 'AlanM70' }],
  ['https://ourairports.com/countries/CA/AB/', 'region', { country: 'CA', region: 'AB' }],
  [
    'https://ourairports.com/countries/CA/AB/comments.html',
    'region',
    { country: 'CA', region: 'AB' },
  ],
  ['https://ourairports.com/countries/CA/', 'country', { country: 'CA' }],
  ['https://ourairports.com/countries/CA/problem-reports.html', 'country', { country: 'CA' }],
  ['https://ourairports.com/', 'home', {}],
  ['https://ourairports.com/comments.html', 'home', {}],
  ['https://ourairports.com/problem-reports.html', 'home', {}],
  ['https://ourairports.com/world.html', 'home', {}],
  ['https://ourairports.com/comments.rss', 'home', {}],
  ['https://ourairports.com/problem-reports.rss', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://ourairports.com/airports/CYEG', 'airport', { airport: 'CYEG' }],
  ['https://ourairports.com/Airports/CYEG/', 'airport', { airport: 'CYEG' }],
  ['https://www.ourairports.com/airports/CYEG/', 'airport', { airport: 'CYEG' }],
]

describe('ourairports', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(ourairports, [value, key, params], false)
  })

  it('should return undefined for one comment', () => {
    const value = 'https://ourairports.com/comments/80398/'

    expect(ourairports.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a continent', () => {
    const value = 'https://ourairports.com/continents/NA/'

    expect(ourairports.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ourairports, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(ourairports.getMainUrl(value)).toBe(expected)
  })
})
