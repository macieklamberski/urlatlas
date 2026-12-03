import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import { acomics } from './acomics.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://acomics.ru/~DaveComic/rss', { key: 'acomics:issues' }],
  ['https://acomics.ru/~%D0%9A%D0%BE%D0%BC%D0%B8%D0%BA%D1%81/rss', { key: 'acomics:issues' }],
  ['https://acomics.ru/-Alicecomic/rss', { key: 'acomics:subscriptions' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.acomics.ru/~Example/rss', { key: 'acomics:issues' }],
  ['https://www.acomics.ru/-Alicecomic/rss', { key: 'acomics:subscriptions' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://acomics.ru/~DaveComic/rss', 'https://acomics.ru/~DaveComic/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.acomics.ru/~Example/rss', 'https://acomics.ru/~Example/rss'],
  ['https://www.acomics.ru/-Alicecomic/rss', 'https://acomics.ru/-Alicecomic/rss'],
]

const feedLeftAloneUrls = ['https://acomics.ru/~DaveComic/rss/']

const pageCases: Array<PageCase> = [
  ['https://acomics.ru/~DaveComic', 'comic', { comic: 'DaveComic' }],
  ['https://acomics.ru/~carolcomic/819', 'comic', { comic: 'carolcomic' }],
  ['https://acomics.ru/-Alicecomic', 'user', { username: 'Alicecomic' }],
  ['https://acomics.ru/-Alicecomic/list2', 'user', { username: 'Alicecomic' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.acomics.ru/~DaveComic', 'comic', { comic: 'DaveComic' }],
  ['https://www.acomics.ru/~DaveComic/1', 'comic', { comic: 'DaveComic' }],
]

const refusedPageValues: Array<string> = [
  'https://acomics.ru/~',
  'https://acomics.ru/comics',
  'https://acomics.ru/',
  'https://example.com/~DaveComic',
  'https://example.com/',
  'not-a-url',
]

describe('acomics', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = acomics.feeds.readUrl(value)

      expect(acomics.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a comic page', () => {
      const value = 'https://acomics.ru/~DaveComic'

      expect(acomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an issue page', () => {
      const value = 'https://acomics.ru/~DaveComic/1'

      expect(acomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://acomics.ru/-Alicecomic'

      expect(acomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a prefix', () => {
      const value = 'https://acomics.ru/comics/rss'

      expect(acomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comic prefix with no name after it', () => {
      const value = 'https://acomics.ru/~/rss'

      expect(acomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user prefix with no name after it', () => {
      const value = 'https://acomics.ru/-/rss'

      expect(acomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a comic feed', () => {
      const value = 'https://acomics.ru/~DaveComic/rss/extra'

      expect(acomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/~DaveComic/rss'

      expect(acomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(acomics.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the issues feed of a comic', () => {
      const value = { comic: 'DaveComic' }
      const expected = 'https://acomics.ru/~DaveComic/rss'

      expect(acomics.feeds.getFeedUrl('issues', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII comic name', () => {
      const value = { comic: 'Комикс' }
      const expected = 'https://acomics.ru/~%D0%9A%D0%BE%D0%BC%D0%B8%D0%BA%D1%81/rss'

      expect(acomics.feeds.getFeedUrl('issues', { values: value })).toBe(expected)
    })

    it('should return undefined for the issues feed without a comic', () => {
      const value = {}

      expect(acomics.feeds.getFeedUrl('issues', { values: value })).toBeUndefined()
    })

    it('should build the subscriptions feed of a user', () => {
      const value = { username: 'Alicecomic' }
      const expected = 'https://acomics.ru/-Alicecomic/rss'

      expect(acomics.feeds.getFeedUrl('subscriptions', { values: value })).toBe(expected)
    })

    it('should return undefined for the subscriptions feed without a username', () => {
      const value = {}

      expect(acomics.feeds.getFeedUrl('subscriptions', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [acomics])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = acomics.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [acomics])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep an issues feed already on its main URL', () => {
      const value = 'https://acomics.ru/~DaveComic/rss'

      expect(getMainFeedUrl(value, [acomics])).toBe(value)
    })

    it('should keep a subscriptions feed already on its main URL', () => {
      const value = 'https://acomics.ru/-Alicecomic/rss'

      expect(getMainFeedUrl(value, [acomics])).toBe(value)
    })

    it('should return undefined for an issues feed with a trailing slash', () => {
      const value = 'http://www.acomics.ru/~DaveComic/rss/'

      expect(getMainFeedUrl(value, [acomics])).toBeUndefined()
    })

    it('should return undefined for a comic page', () => {
      const value = 'http://www.acomics.ru/~DaveComic'

      expect(getMainFeedUrl(value, [acomics])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [acomics])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = acomics.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(acomics.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = acomics.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
