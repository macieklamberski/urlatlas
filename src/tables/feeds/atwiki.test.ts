import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { atwiki } from './atwiki.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://w.atwiki.jp/example/rss10.xml', { key: 'atwiki:updated-pages', format: 'rdf' }],
  ['https://w.atwiki.jp/example/rss', { key: 'atwiki:updated-pages', format: 'rdf' }],
  ['http://w.atwiki.jp/example/rss10.xml', { key: 'atwiki:updated-pages', format: 'rdf' }],
  ['https://w.atwiki.jp/example/feed.atom', { key: 'atwiki:updated-pages', format: 'atom' }],
  ['https://w.atwiki.jp/example/rss10_new.xml', { key: 'atwiki:new-pages', format: 'rdf' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://w.atwiki.jp/example/rss', 'https://w.atwiki.jp/example/rss10.xml'],
  ['http://w.atwiki.jp/example/rss', 'http://w.atwiki.jp/example/rss10.xml'],
  ['http://w.atwiki.jp/example/rss10.xml', 'http://w.atwiki.jp/example/rss10.xml'],
  ['http://w.atwiki.jp/example/feed.atom', 'http://w.atwiki.jp/example/feed.atom'],
]

const feedLeftAloneUrls = [
  'https://w.atwiki.jp/example/pages/1.html',
  'https://example.com/example/rss',
]

describe('atwiki', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(atwiki, [value, expected], false)
    })

    it('should return undefined for a wiki page', () => {
      const value = 'https://w.atwiki.jp/example/pages/1.html'

      expect(atwiki.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a wiki root', () => {
      const value = 'https://w.atwiki.jp/example/'

      expect(atwiki.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file', () => {
      const value = 'https://w.atwiki.jp/example/rss20.xml'

      expect(atwiki.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a legacy numbered host', () => {
      const value = 'https://www65.atwiki.jp/example/rss10.xml'

      expect(atwiki.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://atwiki.jp/example/rss10.xml'

      expect(atwiki.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/example/rss10.xml'

      expect(atwiki.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RDF updated pages feed of a wiki', () => {
      const value = { wiki: 'example' }
      const expected = 'https://w.atwiki.jp/example/rss10.xml'

      expect(atwiki.getFeedUrl('updated-pages', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom updated pages feed of a wiki', () => {
      const value = { wiki: 'example' }
      const expected = 'https://w.atwiki.jp/example/feed.atom'

      expect(atwiki.getFeedUrl('updated-pages', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the new pages feed of a wiki', () => {
      const value = { wiki: 'example' }
      const expected = 'https://w.atwiki.jp/example/rss10_new.xml'

      expect(atwiki.getFeedUrl('new-pages', { values: value, format: 'rdf' })).toBe(expected)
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
      const spellings = atwiki.getFeedSpellings('updated-pages', {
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
      const spellings = atwiki.getFeedSpellings('updated-pages', {
        values: value,
        format: 'atom',
      })

      expect(spellings).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(atwiki, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(atwiki.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
