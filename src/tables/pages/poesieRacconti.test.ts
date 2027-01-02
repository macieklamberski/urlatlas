import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { poesieRacconti } from './poesieRacconti.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.poesieracconti.it/community/utenti/Vincenzo63/random',
    'https://www.poesieracconti.it/community/utenti/Vincenzo63',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.poesieracconti.it/community/utenti/Vincenzo63',
    'author',
    { author: 'Vincenzo63', scheme: 'https' },
  ],
  [
    'https://www.poesieracconti.it/community/utenti/Vincenzo63/random',
    'author',
    { author: 'Vincenzo63', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://poesieracconti.it/community/utenti/Vincenzo63',
    'author',
    { author: 'Vincenzo63', scheme: 'https' },
  ],
]

describe('poesieracconti', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(poesieRacconti, [value, key, params], false)
  })

  it('should return undefined for a feed, which has lost the case of the name', () => {
    const value = 'https://www.poesieracconti.it/rss/vincenzo63.xml'

    expect(poesieRacconti.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a poem', () => {
    const value = 'https://www.poesieracconti.it/poesie/opera-115699'

    expect(poesieRacconti.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(poesieRacconti, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(poesieRacconti.getMainUrl(value)).toBe(expected)
  })
})
