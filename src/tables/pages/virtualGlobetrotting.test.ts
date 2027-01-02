import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { virtualGlobetrotting } from './virtualGlobetrotting.js'

const pageCases: Array<PageCase> = [
  [
    'https://virtualglobetrotting.com/category/buildings/dining/',
    'category',
    { section: 'buildings', category: 'dining', scheme: 'https' },
  ],
  [
    'https://virtualglobetrotting.com/category/buildings/dining/25/',
    'category',
    { section: 'buildings', category: 'dining', scheme: 'https' },
  ],
  [
    'https://virtualglobetrotting.com/category/buildings/dining/rss.xml',
    'category',
    { section: 'buildings', category: 'dining', scheme: 'https' },
  ],
  ['https://virtualglobetrotting.com/countries/FR/', 'country', { country: 'FR', scheme: 'https' }],
  [
    'https://virtualglobetrotting.com/countries/DE/berlin/',
    'country',
    { country: 'DE', scheme: 'https' },
  ],
  [
    'https://virtualglobetrotting.com/countries/FR/rss.xml',
    'country',
    { country: 'FR', scheme: 'https' },
  ],
  ['https://virtualglobetrotting.com/states/TX/', 'state', { state: 'TX', scheme: 'https' }],
  ['https://virtualglobetrotting.com/states/TX/25/', 'state', { state: 'TX', scheme: 'https' }],
  ['https://virtualglobetrotting.com/states/TX/rss.xml', 'state', { state: 'TX', scheme: 'https' }],
  ['https://virtualglobetrotting.com/forums/', 'forum', { scheme: 'https' }],
  [
    'https://virtualglobetrotting.com/forums/showflat.php/Cat/0/Number/15813/Main/15813/',
    'forum',
    { scheme: 'https' },
  ],
  ['https://virtualglobetrotting.com/forums.xml', 'forum', { scheme: 'https' }],
  ['https://virtualglobetrotting.com/', 'home', { scheme: 'https' }],
  ['https://virtualglobetrotting.com/rss.xml', 'home', { scheme: 'https' }],
  ['https://virtualglobetrotting.com/category/buildings/', 'home', { scheme: 'https' }],
  [
    'https://virtualglobetrotting.com/map/alma-tunnel-where-lady-diana-died/',
    'home',
    { scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://virtualglobetrotting.com/category/buildings/dining',
    'category',
    { section: 'buildings', category: 'dining', scheme: 'https' },
  ],
  ['https://virtualglobetrotting.com/forums', 'forum', { scheme: 'https' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://virtualglobetrotting.com/category/buildings/dining/rss.xml',
    'https://virtualglobetrotting.com/category/buildings/dining/',
  ],
  [
    'https://virtualglobetrotting.com/category/buildings/dining/25/',
    'https://virtualglobetrotting.com/category/buildings/dining/',
  ],
  [
    'https://virtualglobetrotting.com/countries/FR/rss.xml',
    'https://virtualglobetrotting.com/countries/FR/',
  ],
  [
    'https://virtualglobetrotting.com/states/TX/rss.xml',
    'https://virtualglobetrotting.com/states/TX/',
  ],
  ['https://virtualglobetrotting.com/forums.xml', 'https://virtualglobetrotting.com/forums/'],
]

describe('virtualGlobetrotting', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(virtualGlobetrotting, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(virtualGlobetrotting, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(virtualGlobetrotting, [value, expected], false)
    })
  })
})
