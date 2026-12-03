import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { atwiki } from './atwiki.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://w.atwiki.jp/example/rss10.xml', { key: 'atwiki:updated-pages', format: 'rdf' }],
  ['https://w.atwiki.jp/example/rss', { key: 'atwiki:updated-pages', format: 'rdf' }],
  ['http://w.atwiki.jp/example/rss10.xml', { key: 'atwiki:updated-pages', format: 'rdf' }],
  ['https://w.atwiki.jp/example/feed.atom', { key: 'atwiki:updated-pages', format: 'atom' }],
  ['https://w.atwiki.jp/example/rss10_new.xml', { key: 'atwiki:new-pages', format: 'rdf' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://w.atwiki.jp/example/rss', 'https://w.atwiki.jp/example/rss10.xml'],
  ['http://w.atwiki.jp/example/rss', 'https://w.atwiki.jp/example/rss10.xml'],
  ['http://w.atwiki.jp/example/rss10.xml', 'https://w.atwiki.jp/example/rss10.xml'],
  ['http://w.atwiki.jp/example/feed.atom', 'https://w.atwiki.jp/example/feed.atom'],
]

const feedMainUrls = [
  'https://w.atwiki.jp/example/rss10.xml',
  'https://w.atwiki.jp/example/feed.atom',
  'https://w.atwiki.jp/example/rss10_new.xml',
]

const feedLeftAloneUrls = [
  'https://w.atwiki.jp/example/pages/1.html',
  'https://example.com/example/rss',
]

const pageCases: Array<PageCase> = [
  ['https://w.atwiki.jp/mywiki/pages/1.html', 'wiki', { wiki: 'mywiki' }],
  ['https://w.atwiki.jp/example/', 'wiki', { wiki: 'example' }],
  ['https://w.atwiki.jp/example/pages/1.html', 'wiki', { wiki: 'example' }],
  ['https://w.atwiki.jp/example/?page=Menu', 'wiki', { wiki: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://w.atwiki.jp/',
  'https://example.com/mywiki',
  'https://atwiki.jp/news/29',
  'https://example.com/example/',
  'https://example.com/',
  'not-a-url',
]

describe('atwiki', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = atwiki.feeds.readUrl(value)

      expect(atwiki.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a wiki page', () => {
      const value = 'https://w.atwiki.jp/example/pages/1.html'

      expect(atwiki.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a wiki root', () => {
      const value = 'https://w.atwiki.jp/example/'

      expect(atwiki.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file', () => {
      const value = 'https://w.atwiki.jp/example/rss20.xml'

      expect(atwiki.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a legacy numbered host', () => {
      const value = 'https://www65.atwiki.jp/example/rss10.xml'

      expect(atwiki.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://atwiki.jp/example/rss10.xml'

      expect(atwiki.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/example/rss10.xml'

      expect(atwiki.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RDF updated pages feed of a wiki', () => {
      const value = { wiki: 'example' }
      const expected = 'https://w.atwiki.jp/example/rss10.xml'

      expect(atwiki.feeds.getFeedUrl('updated-pages', { values: value, format: 'rdf' })).toBe(
        expected,
      )
    })

    it('should build the Atom updated pages feed of a wiki', () => {
      const value = { wiki: 'example' }
      const expected = 'https://w.atwiki.jp/example/feed.atom'

      expect(atwiki.feeds.getFeedUrl('updated-pages', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the new pages feed of a wiki', () => {
      const value = { wiki: 'example' }
      const expected = 'https://w.atwiki.jp/example/rss10_new.xml'

      expect(atwiki.feeds.getFeedUrl('new-pages', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should return undefined for the updated pages feed without a wiki', () => {
      const value = {}
      const feedUrl = atwiki.feeds.getFeedUrl('updated-pages', { values: value, format: 'rdf' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RDF updated pages feed at rss10.xml and at rss', () => {
      const value = { wiki: 'example' }
      const expected: FeedSpellings = {
        uri: ['https://w.atwiki.jp/example/rss10.xml', 'https://w.atwiki.jp/example/rss'],
        hint: {
          key: 'atwiki:updated-pages',
          format: 'rdf',
        },
      }
      const spellings = atwiki.feeds.getFeedSpellings('updated-pages', {
        values: value,
        format: 'rdf',
      })

      expect(spellings).toEqual(expected)
    })

    it('should return the Atom updated pages feed under its one spelling', () => {
      const value = { wiki: 'example' }
      const expected: FeedEntry = {
        uri: 'https://w.atwiki.jp/example/feed.atom',
        hint: {
          key: 'atwiki:updated-pages',
          format: 'atom',
        },
      }
      const spellings = atwiki.feeds.getFeedSpellings('updated-pages', {
        values: value,
        format: 'atom',
      })

      expect(spellings).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = atwiki.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [atwiki])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = atwiki.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [atwiki])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [atwiki])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = atwiki.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(atwiki.pages.readUrl(value)).toBeUndefined()
    })
  })
})
