import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { civicplus } from './civicplus.js'

type CivicplusKey = Parameters<typeof civicplus.getFeedUrl>[0]

const feedBuiltCases: Array<[CivicplusKey, string]> = [
  ['news-flash', 'https://example.com/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml'],
  ['blog', 'https://example.com/RSSFeed.aspx?ModID=51&CID=All-blog.xml'],
  ['photo-gallery', 'https://example.com/RSSFeed.aspx?ModID=53&CID=All-0'],
  ['calendar', 'https://example.com/RSSFeed.aspx?ModID=58&CID=All-calendar.xml'],
  ['alert-center', 'https://example.com/RSSFeed.aspx?ModID=63&CID=All-0'],
  ['real-estate', 'https://example.com/RSSFeed.aspx?ModID=64&CID=All-0'],
  ['agenda-center', 'https://example.com/RSSFeed.aspx?ModID=65&CID=All-0'],
  ['jobs', 'https://example.com/RSSFeed.aspx?ModID=66&CID=All-0&CommunityJobs=False'],
  ['media-center', 'https://example.com/RSSFeed.aspx?ModID=92&CID=All-civicmedia.xml'],
  ['pages', 'https://example.com/RSSFeed.aspx?ModID=76&CID=All-0'],
]

describe('civicplus', () => {
  describe('getFeedUrl', () => {
    it.each(feedBuiltCases)('should build the %s feed of a site', (key, expected) => {
      const value = 'https://example.com/CivicAlerts.aspx'
      const pageFeeds = civicplus.forSite(value)

      expect(pageFeeds?.getFeedUrl(key)).toBe(expected)
    })

    it('should keep the scheme and the host of the page', () => {
      const value = 'http://www.example.org/Jobs.aspx'
      const expected = 'http://www.example.org/RSSFeed.aspx?ModID=66&CID=All-0&CommunityJobs=False'
      const pageFeeds = civicplus.forSite(value)

      expect(pageFeeds?.getFeedUrl('jobs')).toBe(expected)
    })

    it('should leave out the query of the page', () => {
      const value = 'https://example.com/QuickLinks.aspx?CID=5'
      const expected = 'https://example.com/RSSFeed.aspx?ModID=76&CID=All-0'
      const pageFeeds = civicplus.forSite(value)

      expect(pageFeeds?.getFeedUrl('pages')).toBe(expected)
    })

    it('should build the feed at the root for a page in a folder', () => {
      const value = 'https://example.com/departments/parks/index.php'
      const expected = 'https://example.com/RSSFeed.aspx?ModID=76&CID=All-0'
      const pageFeeds = civicplus.forSite(value)

      expect(pageFeeds?.getFeedUrl('pages')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the news flash feed with its hint', () => {
      const value = 'https://example.com/CivicAlerts.aspx'
      const expected: FeedEntry = {
        uri: 'https://example.com/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml',
        hint: { key: 'civicplus:news-flash' },
      }
      const pageFeeds = civicplus.forSite(value)

      expect(pageFeeds?.getFeedEntry('news-flash')).toEqual(expected)
    })
  })

  describe('getFeedHint', () => {
    it('should return undefined for a news flash feed, which no host names as CivicPlus', () => {
      const value = 'https://example.com/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml'

      expect(civicplus.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a pages feed as the table builds it', () => {
      const value = 'https://example.com/RSSFeed.aspx?ModID=76&CID=All-0'

      expect(civicplus.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a module page', () => {
      const value = 'https://example.com/CivicAlerts.aspx'

      expect(civicplus.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a site of its own domain', () => {
      const value = 'https://example.com/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml'

      expect(civicplus.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
