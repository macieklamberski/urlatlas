import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { behance } from './behance.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.behance.net/feeds/user?username=alice', { key: 'behance:portfolio' }],
  ['https://behance.net/feeds/user?username=alice', { key: 'behance:portfolio' }],
  ['http://www.behance.net/feeds/user?username=alice', { key: 'behance:portfolio' }],
  [
    'https://www.behance.net/feeds/user?username=alice&content=appreciated',
    { key: 'behance:portfolio' },
  ],
  ['https://www.behance.net/feeds/projects', { key: 'behance:projects' }],
  ['https://behance.net/feeds/projects', { key: 'behance:projects' }],
  ['http://www.behance.net/feeds/projects', { key: 'behance:projects' }],
]

const mainUrlCases: Array<[string, string]> = [
  [
    'https://behance.net/feeds/user?username=alice',
    'https://www.behance.net/feeds/user?username=alice',
  ],
  [
    'http://www.behance.net/feeds/user?username=alice',
    'https://www.behance.net/feeds/user?username=alice',
  ],
  ['https://behance.net/feeds/projects', 'https://www.behance.net/feeds/projects'],
  ['http://www.behance.net/feeds/projects', 'https://www.behance.net/feeds/projects'],
]

describe('behance', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(behance.feeds.getFeedHint(value)).toEqual(expected)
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

    it('should return undefined for a user feed of the search route', () => {
      const value = 'https://www.behance.net/feeds/user?username=search'

      expect(behance.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the portfolio feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.behance.net/feeds/user?username=alice'

      expect(behance.feeds.getFeedUrl('portfolio', value)).toBe(expected)
    })

    it('should encode an ampersand in a username', () => {
      const value = { username: 'alice&bob' }
      const expected = 'https://www.behance.net/feeds/user?username=alice%26bob'

      expect(behance.feeds.getFeedUrl('portfolio', value)).toBe(expected)
    })

    it('should return undefined for the portfolio feed without a username', () => {
      const value = {}

      expect(behance.feeds.getFeedUrl('portfolio', value)).toBeUndefined()
    })

    it('should return undefined for the portfolio feed of the search route', () => {
      const value = { username: 'search' }

      expect(behance.feeds.getFeedUrl('portfolio', value)).toBeUndefined()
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

      expect(behance.feeds.getFeedEntry('portfolio', value)).toEqual(expected)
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
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [behance])).toBe(expected)
    })

    it('should return undefined for a portfolio feed already on its main URL', () => {
      const value = 'https://www.behance.net/feeds/user?username=alice'

      expect(getMainFeedUrl(value, [behance])).toBeUndefined()
    })

    it('should return undefined for the projects feed already on its main URL', () => {
      const value = 'https://www.behance.net/feeds/projects'

      expect(getMainFeedUrl(value, [behance])).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://behance.net/alice'

      expect(getMainFeedUrl(value, [behance])).toBeUndefined()
    })

    it('should return undefined for a user feed of the search route', () => {
      const value = 'https://behance.net/feeds/user?username=search'

      expect(getMainFeedUrl(value, [behance])).toBeUndefined()
    })
  })
})
