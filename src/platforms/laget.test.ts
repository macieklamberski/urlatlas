import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { laget } from './laget.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
  ['http://www.laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
  ['https://laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
  ['http://laget.se/ExempelIF-P14/Home/NewsRss', { key: 'laget:news' }],
  ['https://www.laget.se/exempelif/home/newsrss', { key: 'laget:news' }],
  ['https://www.laget.se/exempelif/home/newsrss/', { key: 'laget:news' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://laget.se/ExempelIF/Home/NewsRss', 'https://www.laget.se/ExempelIF/Home/NewsRss'],
  ['http://www.laget.se/ExempelIF/Home/NewsRss', 'https://www.laget.se/ExempelIF/Home/NewsRss'],
  ['http://laget.se/ExempelIF-P14/Home/NewsRss', 'https://www.laget.se/ExempelIF-P14/Home/NewsRss'],
]

describe('laget', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(laget.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a team page', () => {
      const value = 'https://www.laget.se/ExempelIF'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed at the root of the host', () => {
      const value = 'https://www.laget.se/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a team feed on a laget.se subdomain', () => {
      const value = 'https://exempelif.laget.se/ExempelIF/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed at the root of a laget.se subdomain', () => {
      const value = 'https://exempelif.laget.se/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a club feed on its own domain', () => {
      const value = 'https://www.example.com/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a team feed path on another host', () => {
      const value = 'https://example.com/ExempelIF/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a dot in the team name', () => {
      const value = 'https://www.laget.se/robots.txt/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [laget])).toBe(expected)
    })

    it('should return undefined for a team feed already on www.laget.se over https', () => {
      const value = 'https://www.laget.se/ExempelIF/Home/NewsRss'

      expect(getMainFeedUrl(value, [laget])).toBeUndefined()
    })

    it('should return undefined for a club feed on its own domain', () => {
      const value = 'http://example.com/Home/NewsRss'

      expect(getMainFeedUrl(value, [laget])).toBeUndefined()
    })

    it('should return undefined for a dot in the team name', () => {
      const value = 'https://laget.se/robots.txt/Home/NewsRss'

      expect(getMainFeedUrl(value, [laget])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a team and keep the case of its name', () => {
      const value = laget.feeds.getFeedUrl('news', { team: 'ExempelIF-P14' })
      const expected = 'https://www.laget.se/ExempelIF-P14/Home/NewsRss'

      expect(value).toBe(expected)
    })

    it('should encode a space in a team name', () => {
      const value = laget.feeds.getFeedUrl('news', { team: 'Exempel IF' })
      const expected = 'https://www.laget.se/Exempel%20IF/Home/NewsRss'

      expect(value).toBe(expected)
    })

    it('should return undefined for a news feed without a team or a page', () => {
      const value = laget.feeds.getFeedUrl('news')

      expect(value).toBeUndefined()
    })

    it('should return undefined for a dot in the team name', () => {
      const value = { team: 'robots.txt' }

      expect(laget.feeds.getFeedUrl('news', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the news feed at the root of a club on its own domain', () => {
      const value = 'https://www.example.com/News/1234567/Valkomna-till-traningen'
      const expected: FeedEntry = {
        uri: 'https://www.example.com/Home/NewsRss',
        hint: { key: 'laget:news' },
      }
      const feed = laget.feeds.forUrl(value)?.getFeedEntry('news')

      expect(feed).toEqual(expected)
    })

    it('should keep the http scheme of a club on its own domain', () => {
      const value = 'http://example.com/News/1234567/Valkomna-till-traningen'
      const expected = 'http://example.com/Home/NewsRss'
      const feedUrl = laget.feeds.forUrl(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the team feed on www.laget.se for a team given on any page', () => {
      const value = 'https://www.example.com/News/1234567/Valkomna-till-traningen'
      const expected = 'https://www.laget.se/ExempelIF/Home/NewsRss'
      const feedUrl = laget.feeds.forUrl(value)?.getFeedUrl('news', { team: 'ExempelIF' })

      expect(feedUrl).toBe(expected)
    })
  })
})
