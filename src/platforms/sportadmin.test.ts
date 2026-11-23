import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { sportadmin } from './sportadmin.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://exampleclub.web.sportadmin.se/rss/?SID=12345', { key: 'sportadmin:team' }],
  ['https://exampleclub.web.sportadmin.se/rss/?SID=12345&SID=12345', { key: 'sportadmin:team' }],
  ['https://exampleclub.web.sportadmin.se/rss?SID=12345', { key: 'sportadmin:team' }],
  ['http://exampleclub.web.sportadmin.se/rss/?SID=12345', { key: 'sportadmin:team' }],
  ['https://exampleclub.web.sportadmin.se/rss/', { key: 'sportadmin:news' }],
  ['https://exampleclub.web.sportadmin.se/rss', { key: 'sportadmin:news' }],
  ['http://exampleclub.web.sportadmin.se/rss/', { key: 'sportadmin:news' }],
]

const feedLeftAloneUrls = [
  'https://exampleclub.web.sportadmin.se/rss/?SID=12345',
  'http://exampleclub.web.sportadmin.se/rss/?SID=12345',
  'https://exampleclub.web.sportadmin.se/rss?SID=12345',
  'https://exampleclub.web.sportadmin.se/rss/',
  'https://exampleclub.web.sportadmin.se/rss',
  'http://exampleclub.web.sportadmin.se/rss/',
  'https://exampleclub.web.sportadmin.se/start/?ID=2000',
  'https://example.com/rss/',
]

describe('sportadmin', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(sportadmin.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a club page', () => {
      const value = 'https://exampleclub.web.sportadmin.se/start/?ID=2000'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a team page', () => {
      const value = 'https://exampleclub.web.sportadmin.se/?SID=12345'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the club feed', () => {
      const value = 'https://exampleclub.web.sportadmin.se/rss/news'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex domain', () => {
      const value = 'https://web.sportadmin.se/rss/'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a dotted subdomain', () => {
      const value = 'https://alpha.exampleclub.web.sportadmin.se/rss/'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a club name directly under sportadmin.se', () => {
      const value = 'https://exampleclub.sportadmin.se/rss/'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/rss/'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the section id', () => {
      const value = 'https://exampleclub.web.sportadmin.se/rss/?SID=herrlag'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the team feed of a section of the club a page is on', () => {
      const value = 'https://exampleclub.web.sportadmin.se/start/?ID=2000'
      const params = { sectionId: '12345' }
      const expected = 'https://exampleclub.web.sportadmin.se/rss/?SID=12345'
      const pageFeeds = sportadmin.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('team', params)).toBe(expected)
    })

    it('should build the news feed of the club a page is on', () => {
      const value = 'https://exampleclub.web.sportadmin.se/start/?ID=2000'
      const expected = 'https://exampleclub.web.sportadmin.se/rss/'
      const pageFeeds = sportadmin.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should keep the scheme of an http club', () => {
      const value = 'http://exampleclub.web.sportadmin.se/'
      const expected = 'http://exampleclub.web.sportadmin.se/rss/'
      const pageFeeds = sportadmin.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should return undefined for the team feed without a section', () => {
      const value = 'https://exampleclub.web.sportadmin.se/'
      const params = {}
      const pageFeeds = sportadmin.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('team', params)).toBeUndefined()
    })

    it('should return undefined for a word in place of the section id', () => {
      const value = 'https://exampleclub.web.sportadmin.se/'
      const params = { sectionId: 'herrlag' }
      const pageFeeds = sportadmin.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('team', params)).toBeUndefined()
    })

    it('should return undefined for the news feed without a page', () => {
      expect(sportadmin.feeds.getFeedUrl('news')).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [sportadmin])).toBeUndefined()
    })
  })
})
