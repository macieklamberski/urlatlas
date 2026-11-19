import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { acomics } from './acomics.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://acomics.ru/~DaveComic/rss', { key: 'acomics:issues' }],
  ['https://acomics.ru/~DaveComic/rss/', { key: 'acomics:issues' }],
  ['http://www.acomics.ru/~Example/rss', { key: 'acomics:issues' }],
  ['https://acomics.ru/~%D0%9A%D0%BE%D0%BC%D0%B8%D0%BA%D1%81/rss', { key: 'acomics:issues' }],
  ['https://acomics.ru/-Alicecomic/rss', { key: 'acomics:subscriptions' }],
  ['https://www.acomics.ru/-Alicecomic/rss', { key: 'acomics:subscriptions' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['http://acomics.ru/~DaveComic/rss', 'https://acomics.ru/~DaveComic/rss'],
  ['http://www.acomics.ru/~Example/rss', 'https://acomics.ru/~Example/rss'],
  ['https://www.acomics.ru/-Alicecomic/rss', 'https://acomics.ru/-Alicecomic/rss'],
]

describe('acomics', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(acomics.feeds.getFeedHint(value)).toEqual(expected)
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
  })

  describe('getFeedUrl', () => {
    it('should build the issues feed of a comic', () => {
      const value = { comic: 'DaveComic' }
      const expected = 'https://acomics.ru/~DaveComic/rss'

      expect(acomics.feeds.getFeedUrl('issues', value)).toBe(expected)
    })

    it('should encode a non-ASCII comic name', () => {
      const value = { comic: 'Комикс' }
      const expected = 'https://acomics.ru/~%D0%9A%D0%BE%D0%BC%D0%B8%D0%BA%D1%81/rss'

      expect(acomics.feeds.getFeedUrl('issues', value)).toBe(expected)
    })

    it('should return undefined for the issues feed without a comic', () => {
      const value = {}

      expect(acomics.feeds.getFeedUrl('issues', value)).toBeUndefined()
    })

    it('should build the subscriptions feed of a user', () => {
      const value = { username: 'Alicecomic' }
      const expected = 'https://acomics.ru/-Alicecomic/rss'

      expect(acomics.feeds.getFeedUrl('subscriptions', value)).toBe(expected)
    })

    it('should return undefined for the subscriptions feed without a username', () => {
      const value = {}

      expect(acomics.feeds.getFeedUrl('subscriptions', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [acomics])).toBe(expected)
    })

    it('should return undefined for an issues feed already on its main URL', () => {
      const value = 'https://acomics.ru/~DaveComic/rss'

      expect(getMainFeedUrl(value, [acomics])).toBeUndefined()
    })

    it('should return undefined for a subscriptions feed already on its main URL', () => {
      const value = 'https://acomics.ru/-Alicecomic/rss'

      expect(getMainFeedUrl(value, [acomics])).toBeUndefined()
    })

    it('should return undefined for an issues feed with a trailing slash', () => {
      const value = 'http://www.acomics.ru/~DaveComic/rss/'

      expect(getMainFeedUrl(value, [acomics])).toBeUndefined()
    })

    it('should return undefined for a comic page', () => {
      const value = 'http://www.acomics.ru/~DaveComic'

      expect(getMainFeedUrl(value, [acomics])).toBeUndefined()
    })
  })
})
