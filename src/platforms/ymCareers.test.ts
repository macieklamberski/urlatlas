import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ymCareers } from './ymCareers.js'

const feedValues: Array<string> = [
  'https://example.com/jobs?display=rss&keywords=engineer',
  'https://example.com/jobs/category/coaching-basketball?display=rss',
]

describe('ymCareers', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(ymCareers.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the search feed under a root with an empty query', () => {
      const value = {
        root: 'https://example.com/jobs',
        query: '',
      }
      const expected = 'https://example.com/jobs?display=rss'

      expect(ymCareers.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should drop one trailing slash of a search root', () => {
      const value = {
        root: 'https://example.com/jobs/',
        query: '',
      }
      const expected = 'https://example.com/jobs?display=rss'

      expect(ymCareers.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should keep a trailing slash of a search root that ends in two', () => {
      const value = {
        root: 'https://example.com/jobs//',
        query: '',
      }
      const expected = 'https://example.com/jobs/?display=rss'

      expect(ymCareers.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should write the query of the page after display=rss', () => {
      const value = {
        root: 'https://example.com/jobs//',
        query: 'keywords=engineer&resultsPerPage=25',
      }
      const expected = 'https://example.com/jobs/?display=rss&keywords=engineer&resultsPerPage=25'

      expect(ymCareers.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should keep the encoding of the query of the page', () => {
      const value = {
        root: 'https://example.com/jobs/',
        query: 'keywords=a%20b',
      }
      const expected = 'https://example.com/jobs?display=rss&keywords=a%20b'

      expect(ymCareers.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should build the browse feed under the root of its filters', () => {
      const value = {
        root: 'https://example.com/jobs/category/coaching-basketball',
        query: '',
      }
      const expected = 'https://example.com/jobs/category/coaching-basketball?display=rss'

      expect(ymCareers.feeds.getFeedUrl('browse', value)).toBe(expected)
    })

    it('should write the query of a browse page after display=rss', () => {
      const value = {
        root: 'https://example.com/jobs/state_province/texas',
        query: 'keywords=nurse',
      }
      const expected = 'https://example.com/jobs/state_province/texas?display=rss&keywords=nurse'

      expect(ymCareers.feeds.getFeedUrl('browse', value)).toBe(expected)
    })

    it('should keep the http scheme of a browse root', () => {
      const value = {
        root: 'http://example.org/jobs/country/united-states/type/full-time',
        query: '',
      }
      const expected = 'http://example.org/jobs/country/united-states/type/full-time?display=rss'

      expect(ymCareers.feeds.getFeedUrl('browse', value)).toBe(expected)
    })

    it('should return undefined for the search feed without a query', () => {
      const value = { root: 'https://example.com/jobs/' }

      expect(ymCareers.feeds.getFeedUrl('search', value)).toBeUndefined()
    })

    it('should return undefined for the search feed without a root', () => {
      const value = { query: 'keywords=engineer' }

      expect(ymCareers.feeds.getFeedUrl('search', value)).toBeUndefined()
    })

    it('should return undefined for the browse feed without a root', () => {
      const value = { query: '' }

      expect(ymCareers.feeds.getFeedUrl('browse', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the search feed with its hint', () => {
      const value = {
        root: 'https://example.com/jobs/',
        query: 'keywords=engineer',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/jobs?display=rss&keywords=engineer',
        hint: { key: 'ym-careers:search' },
      }

      expect(ymCareers.feeds.getFeedEntry('search', value)).toEqual(expected)
    })

    it('should return the browse feed with its hint', () => {
      const value = {
        root: 'https://example.com/jobs/category/coaching-basketball',
        query: '',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/jobs/category/coaching-basketball?display=rss',
        hint: { key: 'ym-careers:browse' },
      }

      expect(ymCareers.feeds.getFeedEntry('browse', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the search feed under a root passed for a page', () => {
      const value = 'https://example.com/jobs/12345678/assistant-coach'
      const params = {
        root: 'https://example.com/jobs/',
        query: '',
      }
      const expected = 'https://example.com/jobs?display=rss'
      const pageFeeds = ymCareers.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('search', params)).toBe(expected)
    })

    it('should build the browse feed under a root passed for a page', () => {
      const value = 'https://example.com/jobs/level/entry-level/page4'
      const params = {
        root: 'https://example.com/jobs/level/entry-level',
        query: '',
      }
      const expected = 'https://example.com/jobs/level/entry-level?display=rss'
      const pageFeeds = ymCareers.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('browse', params)).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a search feed over http', () => {
      const value = 'http://example.com/jobs?display=rss'

      expect(getMainFeedUrl(value, [ymCareers])).toBeUndefined()
    })
  })
})
