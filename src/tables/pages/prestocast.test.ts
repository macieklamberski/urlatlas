import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { prestocast } from './prestocast.js'

const pageCases: Array<PageCase> = [
  ['https://prestocast.com/borjagiron', 'podcast', { username: 'borjagiron', scheme: 'https' }],
  ['https://prestocast.com/borjagiron/815', 'podcast', { username: 'borjagiron', scheme: 'https' }],
  [
    'https://prestocast.com/borjagiron/feed',
    'podcast',
    { username: 'borjagiron', scheme: 'https' },
  ],
  ['https://prestocast.com', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://prestocast.com/BorjaGiron', 'podcast', { username: 'borjagiron', scheme: 'https' }],
  ['https://prestocast.com/borjagiron/', 'podcast', { username: 'borjagiron', scheme: 'https' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://prestocast.com/borjagiron/feed', 'https://prestocast.com/borjagiron'],
  ['https://prestocast.com/borjagiron/815', 'https://prestocast.com/borjagiron'],
]

describe('prestocast', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(prestocast, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(prestocast, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(prestocast, [value, expected], false)
    })
  })
})
