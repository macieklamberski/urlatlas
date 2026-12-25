import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { laget } from './laget.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
  ['http://www.laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
  ['http://laget.se/ExempelIF-P14/Home/NewsRss', { key: 'laget:news' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.laget.se/ExempelIF/Home/NewsRss', 'http://www.laget.se/ExempelIF/Home/NewsRss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://laget.se/ExempelIF/Home/NewsRss', 'https://www.laget.se/ExempelIF/Home/NewsRss'],
  ['http://laget.se/ExempelIF-P14/Home/NewsRss', 'http://www.laget.se/ExempelIF-P14/Home/NewsRss'],
]

const feedLeftAloneUrls = ['https://www.laget.se/exempelif/home/newsrss/']

describe('laget', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(laget, [value, expected], false)
    })

    it('should return undefined for a team page', () => {
      const value = 'https://www.laget.se/ExempelIF'

      expect(laget.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed at the root of the host', () => {
      const value = 'https://www.laget.se/Home/NewsRss'

      expect(laget.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a team feed on a laget.se subdomain', () => {
      const value = 'https://exempelif.laget.se/ExempelIF/Home/NewsRss'

      expect(laget.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed at the root of a laget.se subdomain', () => {
      const value = 'https://exempelif.laget.se/Home/NewsRss'

      expect(laget.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a club feed on its own domain', () => {
      const value = 'https://www.example.com/Home/NewsRss'

      expect(laget.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a team feed path on another host', () => {
      const value = 'https://example.com/ExempelIF/Home/NewsRss'

      expect(laget.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a dot in the team name', () => {
      const value = 'https://www.laget.se/robots.txt/Home/NewsRss'

      expect(laget.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news feed with its path in lowercase', () => {
      const value = 'https://www.laget.se/exempelif/home/newsrss'

      expect(laget.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(laget, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(laget.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(laget, [value, expected], false)
    })

    it('should keep a team feed already on www.laget.se over https', () => {
      const value = 'https://www.laget.se/ExempelIF/Home/NewsRss'

      expect(laget.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a club feed on its own domain', () => {
      const value = 'http://example.com/Home/NewsRss'

      expect(laget.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a dot in the team name', () => {
      const value = 'https://laget.se/robots.txt/Home/NewsRss'

      expect(laget.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(laget, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a team and keep the case of its name', () => {
      const value = laget.getFeedUrl('news', { values: { team: 'ExempelIF-P14' } })
      const expected = 'https://www.laget.se/ExempelIF-P14/Home/NewsRss'

      expect(value).toBe(expected)
    })

    it('should return undefined for a dot in the team name', () => {
      const value = { team: 'robots.txt' }

      expect(laget.getFeedUrl('news', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the news feed at the root of a club on its own domain', () => {
      const value = 'https://www.example.com/News/1234567/Valkomna-till-traningen'
      const expected: FeedEntry = {
        uri: 'https://www.example.com/Home/NewsRss',
        hint: { key: 'laget:news' },
      }
      const feed = laget.forSite(value)?.getFeedEntry('news')

      expect(feed).toEqual(expected)
    })

    it('should keep the http scheme of a club on its own domain', () => {
      const value = 'http://example.com/News/1234567/Valkomna-till-traningen'
      const expected = 'http://example.com/Home/NewsRss'
      const feedUrl = laget.forSite(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the team feed on www.laget.se for a team given on any page', () => {
      const value = 'https://www.example.com/News/1234567/Valkomna-till-traningen'
      const expected = 'https://www.laget.se/ExempelIF/Home/NewsRss'
      const feedUrl = laget.forSite(value)?.getFeedUrl('news', { values: { team: 'ExempelIF' } })

      expect(feedUrl).toBe(expected)
    })
  })
})
