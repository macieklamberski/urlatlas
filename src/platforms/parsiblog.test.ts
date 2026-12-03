import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { parsiblog } from './parsiblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://alice.parsiblog.com/rss/', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/RSS.aspx', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.ir/RSS.aspx', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/Mag/RSS.aspx', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/Mag/RSS.aspx?SID=13', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/atom/', { key: 'parsiblog:posts', format: 'atom' }],
  ['http://alice.parsiblog.com/ATOM.aspx', { key: 'parsiblog:posts', format: 'atom' }],
  ['http://alice.parsiblog.ir/ATOM.aspx', { key: 'parsiblog:posts', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://alice.parsiblog.com/rss.aspx', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://www.alice.parsiblog.ir/atom/', { key: 'parsiblog:posts', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://alice.parsiblog.com/RSS.aspx', 'http://alice.parsiblog.com/rss/'],
  ['http://alice.parsiblog.ir/RSS.aspx', 'http://alice.parsiblog.ir/rss/'],
  ['http://alice.parsiblog.com/Mag/RSS.aspx', 'http://alice.parsiblog.com/rss/'],
  ['http://alice.parsiblog.com/ATOM.aspx', 'http://alice.parsiblog.com/atom/'],
  ['http://alice.parsiblog.ir/ATOM.aspx', 'http://alice.parsiblog.ir/atom/'],
]

const slashlessFeedUrls: Array<string> = [
  'http://alice.parsiblog.com/rss',
  'http://alice.parsiblog.ir/rss',
  'http://www.alice.parsiblog.com/rss',
  'http://alice.parsiblog.ir/atom',
]

const pageCases: Array<PageCase> = [
  ['http://alice.parsiblog.com/', 'blog', { blog: 'alice', domain: 'parsiblog.com' }],
  ['http://alice.parsiblog.ir/', 'blog', { blog: 'alice', domain: 'parsiblog.ir' }],
  ['https://Alice.ParsiBlog.com/Posts/12/', 'blog', { blog: 'alice', domain: 'parsiblog.com' }],
]

const edgePageCases: Array<PageCase> = [
  ['http://www.alice.parsiblog.com/', 'blog', { blog: 'alice', domain: 'parsiblog.com' }],
  ['http://www.alice.parsiblog.ir/', 'blog', { blog: 'alice', domain: 'parsiblog.ir' }],
]

const refusedPageValues: Array<string> = [
  'http://parsiblog.com/',
  'http://www.ParsiBlog.com/',
  'http://www.parsiblog.ir/',
  'http://x.alice.parsiblog.com/',
  'http://x.alice.parsiblog.ir/',
  'http://www.x.alice.parsiblog.com/',
  'http://example.com/',
  'not-a-url',
]

describe('parsiblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = parsiblog.feeds.readUrl(value)

      expect(parsiblog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(slashlessFeedUrls)('should return undefined for %s, with no slash', (value) => {
      expect(parsiblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://alice.parsiblog.com/Posts/12/'

      expect(parsiblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an Atom feed under the magazine path', () => {
      const value = 'http://alice.parsiblog.com/Mag/ATOM.aspx'

      expect(parsiblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a portal magazine feed', () => {
      const value = 'http://parsiblog.com/Mag/RSS.aspx?SID=13'

      expect(parsiblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the portal', () => {
      const value = 'http://www.parsiblog.com/rss/'

      expect(parsiblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'http://x.alice.parsiblog.com/rss/'

      expect(parsiblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/rss/'

      expect(parsiblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(parsiblog.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the rss feed of a blog on parsiblog.com over http', () => {
      const value = { blog: 'alice' }
      const expected = 'http://alice.parsiblog.com/rss/'

      expect(parsiblog.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the atom feed of a blog on parsiblog.com over http', () => {
      const value = { blog: 'alice' }
      const expected = 'http://alice.parsiblog.com/atom/'

      expect(parsiblog.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the feed on parsiblog.com from an https page on parsiblog.ir', () => {
      const value = 'https://alice.parsiblog.ir/Posts/12/'
      const expected = 'http://alice.parsiblog.com/rss/'
      const pageFeeds = parsiblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: { blog: 'alice' }, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined without the blog', () => {
      const value = {}

      expect(parsiblog.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the atom feed of a blog with its hint', () => {
      const value = { blog: 'alice' }
      const expected: FeedEntry = {
        uri: 'http://alice.parsiblog.com/atom/',
        hint: { key: 'parsiblog:posts', format: 'atom' },
      }

      expect(parsiblog.feeds.getFeedEntry('posts', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the rss feed under /rss/ and its two .aspx paths', () => {
      const value = { blog: 'alice' }
      const expected: FeedSpellings = {
        uri: [
          'http://alice.parsiblog.com/rss/',
          'http://alice.parsiblog.com/RSS.aspx',
          'http://alice.parsiblog.com/Mag/RSS.aspx',
        ],
        hint: { key: 'parsiblog:posts', format: 'rss' },
      }

      expect(parsiblog.feeds.getFeedSpellings('posts', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the atom feed under /atom/ and its .aspx path', () => {
      const value = { blog: 'alice' }
      const expected: FeedSpellings = {
        uri: ['http://alice.parsiblog.com/atom/', 'http://alice.parsiblog.com/ATOM.aspx'],
        hint: { key: 'parsiblog:posts', format: 'atom' },
      }

      expect(parsiblog.feeds.getFeedSpellings('posts', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = parsiblog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [parsiblog])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep an rss feed already on its main URL', () => {
      const value = 'http://alice.parsiblog.com/rss/'

      expect(getMainFeedUrl(value, [parsiblog])).toBe(value)
    })

    it('should keep an atom feed already on its main URL', () => {
      const value = 'http://alice.parsiblog.ir/atom/'

      expect(getMainFeedUrl(value, [parsiblog])).toBe(value)
    })

    it('should return undefined for an rss feed without the trailing slash', () => {
      const value = 'http://alice.parsiblog.com/rss'

      expect(getMainFeedUrl(value, [parsiblog])).toBeUndefined()
    })

    it('should write the .aspx path in lowercase as its main URL', () => {
      const value = 'http://alice.parsiblog.com/rss.aspx'
      const expected = 'http://alice.parsiblog.com/rss/'

      expect(getMainFeedUrl(value, [parsiblog])).toBe(expected)
    })

    it('should return undefined for a feed path on the portal', () => {
      const value = 'http://www.parsiblog.com/RSS.aspx'

      expect(getMainFeedUrl(value, [parsiblog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = parsiblog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(parsiblog.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = parsiblog.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
