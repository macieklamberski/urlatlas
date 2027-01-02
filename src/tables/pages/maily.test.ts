import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { maily } from './maily.js'

const pageCases: Array<PageCase> = [
  ['https://maily.so/tangtang', 'newsletter', { newsletter: 'tangtang', scheme: 'https' }],
  [
    'https://maily.so/tangtang/posts/1do180e9rx6',
    'newsletter',
    { newsletter: 'tangtang', scheme: 'https' },
  ],
  ['https://maily.so/tangtang/feed', 'newsletter', { newsletter: 'tangtang', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://maily.so/tangtang/', 'newsletter', { newsletter: 'tangtang', scheme: 'https' }],
]

const unreadUrls = ['https://maily.so/']

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://maily.so/tangtang/feed', 'https://maily.so/tangtang'],
]

const edgePageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://maily.so/TangTang', 'https://maily.so/tangtang'],
]

describe('maily', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(maily, [value, key, params], false)
    })

    it.each(unreadUrls)('should return undefined for %s', (value) => {
      expect(maily.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(maily, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(maily, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainUrl(maily, [value, expected], true)
      })
    })
  })
})
