import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ameblo } from './ameblo.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://rssblog.ameba.jp/bob6262/rss20.xml', { key: 'ameblo:posts', format: 'rss' }],
  ['https://rssblog.ameba.jp/bob6262/atom.xml', { key: 'ameblo:posts', format: 'atom' }],
  ['https://rssblog.ameba.jp/bob6262/rss.html', { key: 'ameblo:posts', format: 'rdf' }],
  ['http://rssblog.ameba.jp/carol-retro/rss.html', { key: 'ameblo:posts', format: 'rdf' }],
  ['https://ameblo.jp/bob6262/rss20.xml', { key: 'ameblo:posts', format: 'rss' }],
  ['https://ameblo.jp/carol-retro/atom.xml', { key: 'ameblo:posts', format: 'atom' }],
  ['https://ameblo.jp/bob6262/rss.html', { key: 'ameblo:posts', format: 'rdf' }],
  ['http://ameblo.jp/bob6262/atom.xml', { key: 'ameblo:posts', format: 'atom' }],
  ['https://www.ameblo.jp/bob6262/rss20.xml', { key: 'ameblo:posts', format: 'rss' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://ameblo.jp/bob6262/rss20.xml', 'https://rssblog.ameba.jp/bob6262/rss20.xml'],
  ['https://ameblo.jp/carol-retro/atom.xml', 'https://rssblog.ameba.jp/carol-retro/atom.xml'],
  ['https://ameblo.jp/bob6262/rss.html', 'https://rssblog.ameba.jp/bob6262/rss.html'],
  ['https://www.ameblo.jp/bob6262/rss20.xml', 'https://rssblog.ameba.jp/bob6262/rss20.xml'],
  ['http://ameblo.jp/bob6262/atom.xml', 'https://rssblog.ameba.jp/bob6262/atom.xml'],
  ['http://rssblog.ameba.jp/carol-retro/rss.html', 'https://rssblog.ameba.jp/carol-retro/rss.html'],
]

const leftAloneUrls = [
  'https://rssblog.ameba.jp/bob6262/rss20.xml',
  'https://rssblog.ameba.jp/bob6262/atom.xml',
  'https://rssblog.ameba.jp/bob6262/rss.html',
  'https://ameblo.jp/bob6262/entry-12345678901.html',
  'https://example.com/bob6262/rss.html',
]

describe('ameblo', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(ameblo.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://ameblo.jp/bob6262/entry-12345678901.html'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://ameblo.jp/bob6262/'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page on rssblog.ameba.jp', () => {
      const value = 'https://rssblog.ameba.jp/bob6262/'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file', () => {
      const value = 'https://ameblo.jp/bob6262/rss.xml'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the ameba.jp apex', () => {
      const value = 'https://ameba.jp/bob6262/rss20.xml'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/bob6262/rss.html'

      expect(ameblo.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a blog on rssblog.ameba.jp', () => {
      const value = { username: 'bob6262' }
      const expected = 'https://rssblog.ameba.jp/bob6262/rss20.xml'

      expect(ameblo.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should build the Atom posts feed of a blog on rssblog.ameba.jp', () => {
      const value = { username: 'bob6262' }
      const expected = 'https://rssblog.ameba.jp/bob6262/atom.xml'

      expect(ameblo.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should build the RDF posts feed of a blog on rssblog.ameba.jp', () => {
      const value = { username: 'bob6262' }
      const expected = 'https://rssblog.ameba.jp/bob6262/rss.html'

      expect(ameblo.feeds.getFeedUrl('posts', value, 'rdf')).toBe(expected)
    })

    it('should build the feed on rssblog.ameba.jp from a blog page on ameblo.jp', () => {
      const value = 'https://ameblo.jp/bob6262/'
      const params = { username: 'bob6262' }
      const expected = 'https://rssblog.ameba.jp/bob6262/rss20.xml'
      const pageFeeds = ameblo.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(ameblo.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS feed on rssblog.ameba.jp and on the host of the page', () => {
      const value = 'https://ameblo.jp/bob6262/'
      const params = { username: 'bob6262' }
      const expected: FeedEntry = {
        uri: ['https://rssblog.ameba.jp/bob6262/rss20.xml', 'https://ameblo.jp/bob6262/rss20.xml'],
        hint: {
          key: 'ameblo:posts',
          format: 'rss',
        },
      }
      const pageFeeds = ameblo.feeds.forUrl(value)

      expect(pageFeeds?.getFeedSpellings('posts', params, 'rss')).toEqual(expected)
    })

    it('should keep the scheme and the www host of the page in the second spelling', () => {
      const value = 'http://www.ameblo.jp/bob6262/'
      const params = { username: 'bob6262' }
      const expected: FeedEntry = {
        uri: [
          'https://rssblog.ameba.jp/bob6262/rss20.xml',
          'http://www.ameblo.jp/bob6262/rss20.xml',
        ],
        hint: {
          key: 'ameblo:posts',
          format: 'rss',
        },
      }
      const pageFeeds = ameblo.feeds.forUrl(value)

      expect(pageFeeds?.getFeedSpellings('posts', params, 'rss')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [ameblo])).toBe(expected)
    })

    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [ameblo])).toBeUndefined()
    })
  })
})
