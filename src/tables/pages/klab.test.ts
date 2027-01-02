import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { klab } from './klab.js'

const pageCases: Array<PageCase> = [
  ['http://klab.lv/users/eizhens/', 'journal', { username: 'eizhens' }],
  ['http://klab.lv/users/eizhens/1234.html', 'journal', { username: 'eizhens' }],
  ['http://klab.lv/~eizhens', 'journal', { username: 'eizhens' }],
  ['http://klab.lv/userinfo.bml?user=eizhens', 'journal', { username: 'eizhens' }],
  ['http://klab.lv/users/eizhens/data/rss', 'journal', { username: 'eizhens' }],
  ['http://klab.lv/~eizhens/data/atom', 'journal', { username: 'eizhens' }],
  ['http://klab.lv/community/krogi/', 'community', { community: 'krogi' }],
  ['http://klab.lv/community/krogi/1234.html', 'community', { community: 'krogi' }],
  ['http://klab.lv/community/krogi/data/rss', 'community', { community: 'krogi' }],
  ['http://klab.lv/stats/latest.bml', 'latest', {}],
  ['http://klab.lv/stats/latest-rss.bml', 'latest', {}],
]

const edgePageCases: Array<PageCase> = [
  ['http://klab.lv/users/eizhens', 'journal', { username: 'eizhens' }],
  ['https://www.klab.lv/community/krogi', 'community', { community: 'krogi' }],
  ['http://klab.lv/stats/latest-rss.bml/', 'latest', {}],
]

const unreadUrls = ['http://klab.lv/']

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://klab.lv/~eizhens/data/rss', 'http://klab.lv/users/eizhens/'],
  ['http://klab.lv/userinfo.bml?user=eizhens', 'http://klab.lv/users/eizhens/'],
  ['http://klab.lv/community/krogi/data/atom', 'http://klab.lv/community/krogi/'],
  ['http://klab.lv/stats/latest-rss.bml', 'http://klab.lv/stats/latest.bml'],
]

const edgePageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://klab.lv/users/Eizhens/', 'http://klab.lv/users/eizhens/'],
  ['http://klab.lv/community/Krogi/', 'http://klab.lv/community/krogi/'],
]

describe('klab', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(klab, [value, key, params], false)
    })

    it.each(unreadUrls)('should return undefined for %s', (value) => {
      expect(klab.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(klab, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(klab, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainUrl(klab, [value, expected], true)
      })
    })
  })
})
