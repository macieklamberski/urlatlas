import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { loomji } from './loomji.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.loomji.fr/bordeaux-33063/vie-locale/?f=messages',
    'https://www.loomji.fr/bordeaux-33063/',
  ],
  ['https://www.loomji.fr/rss/?region=bretagne', 'https://www.loomji.fr/region/bretagne/'],
  [
    'https://www.loomji.fr/departement/gironde/?tri=alpha',
    'https://www.loomji.fr/departement/gironde/',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.loomji.fr/bordeaux-33063/',
    'commune',
    { commune: 'bordeaux', communeId: '33063', scheme: 'https' },
  ],
  [
    'https://www.loomji.fr/angerville-l-orcher-76014/vie-locale/avis-26574.htm',
    'commune',
    { commune: 'angerville-l-orcher', communeId: '76014', scheme: 'https' },
  ],
  [
    'https://www.loomji.fr/casalta-2B072/photo/casalta-93108.htm',
    'commune',
    { commune: 'casalta', communeId: '2B072', scheme: 'https' },
  ],
  [
    'https://www.loomji.fr/departement/gironde/',
    'department',
    { department: 'gironde', scheme: 'https' },
  ],
  [
    'https://www.loomji.fr/departement/gironde/photos/',
    'department',
    { department: 'gironde', scheme: 'https' },
  ],
  ['https://www.loomji.fr/region/bretagne/', 'region', { region: 'bretagne', scheme: 'https' }],
  [
    'https://www.loomji.fr/region/bretagne/photos/',
    'region',
    { region: 'bretagne', scheme: 'https' },
  ],
  ['https://www.loomji.fr/rss/?region=bretagne', 'region', { region: 'bretagne', scheme: 'https' }],
  ['https://www.loomji.fr/', 'site', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.loomji.fr/bordeaux-33063',
    'commune',
    { commune: 'bordeaux', communeId: '33063', scheme: 'https' },
  ],
  [
    'https://loomji.fr/bordeaux-33063/',
    'commune',
    { commune: 'bordeaux', communeId: '33063', scheme: 'https' },
  ],
]

describe('loomji', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(loomji, [value, key, params], false)
  })

  it('should return undefined for the feed of a commune', () => {
    const value = 'https://www.loomji.fr/rss/?code_insee=33063'

    expect(loomji.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for an article', () => {
    const value = 'https://www.loomji.fr/articles/france-parcs-attraction-19530.htm'

    expect(loomji.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a page with a short number', () => {
    const value = 'https://www.loomji.fr/plan-2/'

    expect(loomji.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(loomji, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(loomji.getMainUrl(value)).toBe(expected)
  })
})
