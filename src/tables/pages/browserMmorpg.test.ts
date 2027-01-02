import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { browserMmorpg } from './browserMmorpg.js'

const pageCases: Array<PageCase> = [
  [
    'https://browsermmorpg.com/game-ashen-reach--2115',
    'game',
    { slug: 'ashen-reach', gameId: '2115', scheme: 'https' },
  ],
  [
    'https://browsermmorpg.com/game-rancher.farm--2149?v=40',
    'game',
    { slug: 'rancher.farm', gameId: '2149', scheme: 'https' },
  ],
  [
    'https://browsermmorpg.com/game-ashen-reach--2115/feed.xml',
    'game',
    { slug: 'ashen-reach', gameId: '2115', scheme: 'https' },
  ],
  ['https://browsermmorpg.com/articles', 'articles', { scheme: 'https' }],
  ['https://browsermmorpg.com/articles/car-warfare--1902', 'articles', { scheme: 'https' }],
  ['https://browsermmorpg.com/articles/feed.xml', 'articles', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://browsermmorpg.com/articles/', 'articles', { scheme: 'https' }],
]

const unreadUrls = [
  'https://browsermmorpg.com/',
  'https://browsermmorpg.com/game-archive-old-browser-games--0',
  'https://browsermmorpg.com/users/faspel--15364',
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://browsermmorpg.com/game-ashen-reach--2115/feed.xml',
    'https://browsermmorpg.com/game-ashen-reach--2115',
  ],
  ['https://browsermmorpg.com/articles/feed.xml', 'https://browsermmorpg.com/articles'],
]

describe('browserMmorpg', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(browserMmorpg, [value, key, params], false)
    })

    it.each(unreadUrls)('should return undefined for %s', (value) => {
      expect(browserMmorpg.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(browserMmorpg, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(browserMmorpg, [value, expected], false)
    })
  })
})
