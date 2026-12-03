import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { behance } from './behance.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.behance.net/feeds/user?username=alice', { key: 'behance:portfolio' }],
  ['http://www.behance.net/feeds/user?username=alice', { key: 'behance:portfolio' }],
  [
    'https://www.behance.net/feeds/user?username=alice&content=appreciated',
    { key: 'behance:portfolio' },
  ],
  ['https://www.behance.net/feeds/projects', { key: 'behance:projects' }],
  ['http://www.behance.net/feeds/projects', { key: 'behance:projects' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://behance.net/feeds/user?username=alice', { key: 'behance:portfolio' }],
  ['https://behance.net/feeds/projects', { key: 'behance:projects' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.behance.net/feeds/user?username=alice',
    'https://www.behance.net/feeds/user?username=alice',
  ],
  ['http://www.behance.net/feeds/projects', 'https://www.behance.net/feeds/projects'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://behance.net/feeds/user?username=alice',
    'https://www.behance.net/feeds/user?username=alice',
  ],
  ['https://behance.net/feeds/projects', 'https://www.behance.net/feeds/projects'],
]

const pageCases: Array<PageCase> = [
  ['https://www.behance.net/johndoe', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/johndoe/appreciated', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/JohnDoe', 'profile', { username: 'JohnDoe' }],
  ['https://www.behance.net/johndoe/projects', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/johndoe/unknown', 'home', {}],
  ['https://www.behance.net/search/projects?search=logo', 'home', { section: 'projects' }],
  ['https://www.behance.net/gallery/123456/Brand-Identity', 'home', {}],
  ['https://www.behance.net/', 'home', {}],
  ['https://www.behance.net/feeds', 'profile', { username: 'feeds' }],
  ['https://www.behance.net/galleries', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.behance.net/johndoe/', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/johndoe/Appreciated', 'profile', { username: 'johndoe' }],
  ['https://behance.net/johndoe', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/johndoe/Moodboards/', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/Galleries/', 'home', {}],
  ['https://www.behance.net/galleries/', 'home', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/johndoe',
  'https://example.com/behance',
  'not-a-url',
]

describe('behance', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = behance.feeds.readUrl(value)

      expect(behance.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a user feed without a username', () => {
      const value = 'https://www.behance.net/feeds/user'

      expect(behance.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed with an empty username', () => {
      const value = 'https://www.behance.net/feeds/user?username='

      expect(behance.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the bare feeds path', () => {
      const value = 'https://www.behance.net/feeds'

      expect(behance.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://www.behance.net/alice'

      expect(behance.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the projects feed path on another host', () => {
      const value = 'https://example.com/feeds/projects'

      expect(behance.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the user feed path on another host', () => {
      const value = 'https://example.com/feeds/user?username=alice'

      expect(behance.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(behance.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the portfolio feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.behance.net/feeds/user?username=alice'

      expect(behance.feeds.getFeedUrl('portfolio', { values: value })).toBe(expected)
    })

    it('should encode an ampersand in a username', () => {
      const value = { username: 'alice&bob' }
      const expected = 'https://www.behance.net/feeds/user?username=alice%26bob'

      expect(behance.feeds.getFeedUrl('portfolio', { values: value })).toBe(expected)
    })

    it('should return undefined for the portfolio feed without a username', () => {
      const value = {}

      expect(behance.feeds.getFeedUrl('portfolio', { values: value })).toBeUndefined()
    })

    it('should build the projects feed', () => {
      const expected = 'https://www.behance.net/feeds/projects'

      expect(behance.feeds.getFeedUrl('projects')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the portfolio feed of a user with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://www.behance.net/feeds/user?username=alice',
        hint: { key: 'behance:portfolio' },
      }

      expect(behance.feeds.getFeedEntry('portfolio', { values: value })).toEqual(expected)
    })

    it('should return the projects feed with its hint', () => {
      const expected: FeedEntry = {
        uri: 'https://www.behance.net/feeds/projects',
        hint: { key: 'behance:projects' },
      }

      expect(behance.feeds.getFeedEntry('projects')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = behance.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [behance])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a portfolio feed already on its main URL', () => {
      const value = 'https://www.behance.net/feeds/user?username=alice'

      expect(getMainFeedUrl(value, [behance])).toBe(value)
    })

    it('should keep the projects feed already on its main URL', () => {
      const value = 'https://www.behance.net/feeds/projects'

      expect(getMainFeedUrl(value, [behance])).toBe(value)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://behance.net/alice'

      expect(getMainFeedUrl(value, [behance])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [behance])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.behance.net/Galleries'
      const expected = 'home'
      const page = behance.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = behance.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(behance.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = behance.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
