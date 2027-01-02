import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { tradevenue } from './tradevenue.js'

const pageCases: Array<PageCase> = [
  ['https://tradevenue.se/', 'home', {}],
  ['https://tradevenue.se/@sparaklokt', 'user', { user: 'sparaklokt' }],
  ['https://tradevenue.se/@sparaklokt/rss', 'user', { user: 'sparaklokt' }],
  ['https://tradevenue.se/user/sparaklokt/rss', 'user', { user: 'sparaklokt' }],
  [
    'https://tradevenue.se/@sparaklokt/basta-fonderna-december-12393',
    'user',
    { user: 'sparaklokt' },
  ],
  ['https://tradevenue.se/aktiebloggare', 'home', {}],
  ['https://tradevenue.se/user/Miljon%C3%A4r%20innan%2030/rss', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://tradevenue.se/@Sparaklokt/', 'user', { user: 'sparaklokt' }],
  ['https://tradevenue.se/user/Sparaklokt/rss/', 'user', { user: 'sparaklokt' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://tradevenue.se/user/Sparaklokt/rss', 'https://tradevenue.se/@sparaklokt'],
  ['https://tradevenue.se/aktiebloggare', 'https://tradevenue.se/'],
]

describe('tradevenue', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(tradevenue, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(tradevenue, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(tradevenue.getMainUrl(value)).toBe(expected)
  })
})
