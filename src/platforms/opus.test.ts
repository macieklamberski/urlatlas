import { describe, expect, it } from 'bun:test'
import { opus } from './opus.js'

describe('opus', () => {
  describe('getFeedUrl', () => {
    it('should drop the paging and sorting pairs and order the rest as the main URL', () => {
      const value =
        'https://example.com/opus4/solrsearch/index/search/searchtype/simple/query/%2A%3A%2A/yearfq/2011/start/0/rows/10/sortfield/score/sortorder/desc/doctypefq/article'
      const expected =
        'https://example.com/opus4/rss/index/index/searchtype/simple/query/*:*/doctypefq/article/yearfq/2011'
      const page = opus.pages.readUrl(value, { isAnyHost: true })

      expect(opus.feeds.getFeedUrl('search', { values: page?.values })).toBe(expected)
    })

    it('should keep paging and sorting pairs in uppercase, which OPUS reads as none', () => {
      const value =
        'https://example.com/solrsearch/index/search/searchtype/simple/query/%2A%3A%2A/Start/0/ROWS/10/SortField/year'
      const expected =
        'https://example.com/rss/index/index/searchtype/simple/query/*:*/ROWS/10/SortField/year/Start/0'
      const page = opus.pages.readUrl(value, { isAnyHost: true })

      expect(opus.feeds.getFeedUrl('search', { values: page?.values })).toBe(expected)
    })

    it('should keep the raw plus a page wrote once its pairs are dropped and ordered', () => {
      const value =
        'https://example.com/solrsearch/index/search/searchtype/simple/query/data/start/0/author_facetfq/Doe%2C+J./rows/10'
      const expected =
        'https://example.com/rss/index/index/searchtype/simple/query/data/author_facetfq/Doe,+J.'
      const page = opus.pages.readUrl(value, { isAnyHost: true })
      const options = {
        values: page?.values,
        rawValues: page?.rawValues,
      }

      expect(opus.feeds.getFeedUrl('search', options)).toBe(expected)
    })

    it('should spell a space in the query as %20', () => {
      const value =
        'https://example.com/solrsearch/index/search/searchtype/simple/query/data%20mining'
      const expected = 'https://example.com/rss/index/index/searchtype/simple/query/data%20mining'
      const page = opus.pages.readUrl(value, { isAnyHost: true })

      expect(opus.feeds.getFeedUrl('search', { values: page?.values })).toBe(expected)
    })

    it('should keep the escaped non-ASCII letters and quote of a query a page wrote', () => {
      const value =
        'https://example.com/solrsearch/index/search/searchtype/simple/query/K%C3%BCnstliche+Intelligenz%22'
      const expected =
        'https://example.com/rss/index/index/searchtype/simple/query/K%C3%BCnstliche+Intelligenz%22'
      const page = opus.pages.readUrl(value, { isAnyHost: true })
      const options = {
        values: page?.values,
        rawValues: page?.rawValues,
      }

      expect(opus.feeds.getFeedUrl('search', options)).toBe(expected)
    })

    it('should encode the stray percent of a malformed query', () => {
      const value = 'https://example.com/solrsearch/index/search/searchtype/simple/query/%E0%A4%A'
      const expected = 'https://example.com/rss/index/index/searchtype/simple/query/%E0%A4%25A'
      const page = opus.pages.readUrl(value, { isAnyHost: true })

      expect(opus.feeds.getFeedUrl('search', { values: page?.values })).toBe(expected)
    })
  })
})
