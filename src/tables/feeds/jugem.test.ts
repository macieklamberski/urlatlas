import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { jugem } from './jugem.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.jugem.jp/?mode=rss', { key: 'jugem:posts', format: 'rdf' }],
  ['http://alice.jugem.cc/?mode=rss', { key: 'jugem:posts', format: 'rdf' }],
  ['https://alice.jugem.jp/index.rdf', { key: 'jugem:posts', format: 'rdf' }],
  ['https://alice.jugem.jp/?mode=atom', { key: 'jugem:posts', format: 'atom' }],
  ['http://alice.jugem.jp/?mode=atom', { key: 'jugem:posts', format: 'atom' }],
  ['https://alice.jugem.cc/?mode=atom', { key: 'jugem:posts', format: 'atom' }],
  ['https://alice.jugem.jp/atom.xml', { key: 'jugem:posts', format: 'atom' }],
  ['http://alice.jugem.jp/atom.xml', { key: 'jugem:posts', format: 'atom' }],
  ['http://jugem.jp/theme/c12/3456/rss', { key: 'jugem:theme', format: 'rdf' }],
  ['https://jugem.jp/theme/c12/3456/rss', { key: 'jugem:theme', format: 'rdf' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.jugem.jp/index.rdf', 'https://alice.jugem.jp/?mode=rss'],
  ['https://alice.jugem.jp/atom.xml', 'https://alice.jugem.jp/?mode=atom'],
  ['http://alice.jugem.jp/atom.xml', 'http://alice.jugem.jp/?mode=atom'],
]

const feedMainUrls = [
  'https://alice.jugem.jp/?mode=rss',
  'http://alice.jugem.cc/?mode=rss',
  'https://alice.jugem.jp/?mode=atom',
  'http://jugem.jp/theme/c12/3456/rss',
]

const feedLeftAloneUrls = ['https://alice.jugem.jp/?eid=123', 'http://blog.example.com/index.rdf']

describe('jugem', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(jugem, [value, expected], false)
    })

    it('should return undefined for a theme page', () => {
      const value = 'http://jugem.jp/theme/c12/3456/'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a theme feed path on a blog', () => {
      const value = 'http://alice.jugem.jp/theme/c12/3456/rss'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.jugem.jp/?eid=123'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.jugem.jp/'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a mode no row lists', () => {
      const value = 'https://alice.jugem.jp/?mode=rss2'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on the apex portal', () => {
      const value = 'https://jugem.jp/?mode=rss'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on the www portal', () => {
      const value = 'https://www.jugem.jp/?mode=atom'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on a nested subdomain', () => {
      const value = 'https://blog.alice.jugem.jp/?mode=rss'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on a custom domain', () => {
      const value = 'http://blog.example.com/?mode=rss'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an index.rdf on a custom domain', () => {
      const value = 'http://blog.example.com/index.rdf'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the theme category', () => {
      const value = 'http://jugem.jp/theme/hobby/3456/rss'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the theme id', () => {
      const value = 'http://jugem.jp/theme/c12/cooking/rss'

      expect(jugem.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS 1.0 feed of the blog a post page is on', () => {
      const value = 'https://alice.jugem.jp/?eid=123'
      const expected = 'https://alice.jugem.jp/?mode=rss'
      const pageFeeds = jugem.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom feed of the blog a post page is on', () => {
      const value = 'https://alice.jugem.jp/?eid=123'
      const expected = 'https://alice.jugem.jp/?mode=atom'
      const pageFeeds = jugem.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http blog on jugem.cc', () => {
      const value = 'http://alice.jugem.cc/'
      const expected = 'http://alice.jugem.cc/?mode=rss'
      const pageFeeds = jugem.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS 1.0 feed of a blog on a custom domain', () => {
      const value = 'http://blog.example.com/'
      const expected = 'http://blog.example.com/?mode=rss'
      const pageFeeds = jugem.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom feed of a blog on a custom domain', () => {
      const value = 'http://blog.example.com/'
      const expected = 'http://blog.example.com/?mode=atom'
      const pageFeeds = jugem.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a theme', () => {
      const value = {
        category: 'c12',
        theme: '3456',
      }
      const expected = 'http://jugem.jp/theme/c12/3456/rss'

      expect(jugem.getFeedUrl('theme', { values: value })).toBe(expected)
    })

    it('should build the theme feed over http for an https theme page', () => {
      const value = 'https://jugem.jp/theme/c12/3456/'
      const params = {
        category: 'c12',
        theme: '3456',
      }
      const expected = 'http://jugem.jp/theme/c12/3456/rss'
      const pageFeeds = jugem.forSite(value)

      expect(pageFeeds?.getFeedUrl('theme', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should return undefined for the theme feed of a word in place of the category', () => {
      const value = {
        category: 'hobby',
        theme: '3456',
      }

      expect(jugem.getFeedUrl('theme', { values: value })).toBeUndefined()
    })

    it('should return undefined for the theme feed of a word in place of the theme id', () => {
      const value = {
        category: 'c12',
        theme: 'cooking',
      }

      expect(jugem.getFeedUrl('theme', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS 1.0 feed under ?mode=rss and at /index.rdf', () => {
      const value = 'https://alice.jugem.jp/?eid=123'
      const expected: FeedSpellings = {
        uri: ['https://alice.jugem.jp/?mode=rss', 'https://alice.jugem.jp/index.rdf'],
        hint: {
          key: 'jugem:posts',
          format: 'rdf',
        },
      }
      const pageFeeds = jugem.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { format: 'rdf' })).toEqual(expected)
    })

    it('should return the Atom feed under ?mode=atom and at /atom.xml', () => {
      const value = 'https://alice.jugem.jp/?eid=123'
      const expected: FeedSpellings = {
        uri: ['https://alice.jugem.jp/?mode=atom', 'https://alice.jugem.jp/atom.xml'],
        hint: {
          key: 'jugem:posts',
          format: 'atom',
        },
      }
      const pageFeeds = jugem.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(jugem, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(jugem, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(jugem.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a theme feed over https with a word as its category', () => {
      const value = 'https://jugem.jp/theme/hobby/3456/rss'

      expect(jugem.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
