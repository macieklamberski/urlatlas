import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { acomics } from './acomics.js'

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
  ['http://acomics.ru/~DaveComic/rss', 'http://acomics.ru/~DaveComic/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.acomics.ru/~Example/rss', 'http://acomics.ru/~Example/rss'],
  ['https://www.acomics.ru/-Alicecomic/rss', 'https://acomics.ru/-Alicecomic/rss'],
]

const feedLeftAloneUrls = ['https://acomics.ru/~DaveComic/rss/']

describe('acomics', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(acomics, [value, expected], false)
    })

    it('should return undefined for a comic page', () => {
      const value = 'https://acomics.ru/~DaveComic'

      expect(acomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an issue page', () => {
      const value = 'https://acomics.ru/~DaveComic/1'

      expect(acomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://acomics.ru/-Alicecomic'

      expect(acomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a prefix', () => {
      const value = 'https://acomics.ru/comics/rss'

      expect(acomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comic prefix with no name after it', () => {
      const value = 'https://acomics.ru/~/rss'

      expect(acomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user prefix with no name after it', () => {
      const value = 'https://acomics.ru/-/rss'

      expect(acomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a comic feed', () => {
      const value = 'https://acomics.ru/~DaveComic/rss/extra'

      expect(acomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/~DaveComic/rss'

      expect(acomics.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(acomics, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the issues feed of a comic', () => {
      const value = { comic: 'DaveComic' }
      const expected = 'https://acomics.ru/~DaveComic/rss'

      expect(acomics.getFeedUrl('issues', { values: value })).toBe(expected)
    })

    it('should build the subscriptions feed of a user', () => {
      const value = { username: 'Alicecomic' }
      const expected = 'https://acomics.ru/-Alicecomic/rss'

      expect(acomics.getFeedUrl('subscriptions', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(acomics.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(acomics, [value, expected], false)
    })

    it('should return undefined for an issues feed with a trailing slash', () => {
      const value = 'http://www.acomics.ru/~DaveComic/rss/'

      expect(acomics.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a comic page', () => {
      const value = 'http://www.acomics.ru/~DaveComic'

      expect(acomics.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(acomics, [value, expected], true)
      })
    })
  })
})
