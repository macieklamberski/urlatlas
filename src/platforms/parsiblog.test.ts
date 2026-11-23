import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { parsiblog } from './parsiblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://alice.parsiblog.com/rss/', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/rss', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.ir/rss', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://www.alice.parsiblog.com/rss', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/RSS.aspx', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/rss.aspx', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.ir/RSS.aspx', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/Mag/RSS.aspx', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/Mag/RSS.aspx?SID=13', { key: 'parsiblog:posts', format: 'rss' }],
  ['http://alice.parsiblog.com/atom/', { key: 'parsiblog:posts', format: 'atom' }],
  ['http://alice.parsiblog.ir/atom', { key: 'parsiblog:posts', format: 'atom' }],
  ['http://www.alice.parsiblog.ir/atom/', { key: 'parsiblog:posts', format: 'atom' }],
  ['http://alice.parsiblog.com/ATOM.aspx', { key: 'parsiblog:posts', format: 'atom' }],
  ['http://alice.parsiblog.ir/ATOM.aspx', { key: 'parsiblog:posts', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://alice.parsiblog.com/RSS.aspx', 'http://alice.parsiblog.com/rss/'],
  ['http://alice.parsiblog.ir/RSS.aspx', 'http://alice.parsiblog.ir/rss/'],
  ['http://alice.parsiblog.com/Mag/RSS.aspx', 'http://alice.parsiblog.com/rss/'],
  ['http://alice.parsiblog.com/ATOM.aspx', 'http://alice.parsiblog.com/atom/'],
  ['http://alice.parsiblog.ir/ATOM.aspx', 'http://alice.parsiblog.ir/atom/'],
]

const pageCases: Array<PageCase> = [
  ['http://alice.parsiblog.com/', 'blog', { blog: 'alice', domain: 'parsiblog.com' }],
  ['http://alice.parsiblog.ir/', 'blog', { blog: 'alice', domain: 'parsiblog.ir' }],
  [
    'https://Alice.ParsiBlog.com/Posts/12/',
    'blog',
    { blog: 'alice', domain: 'parsiblog.com', tail: 'Posts/12' },
  ],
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
      expect(parsiblog.feeds.getFeedHint(value)).toEqual(expected)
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
  })

  describe('getFeedUrl', () => {
    it('should build the rss feed of a blog under the scheme and host given', () => {
      const value = {
        scheme: 'http',
        host: 'alice.parsiblog.com',
      }
      const expected = 'http://alice.parsiblog.com/rss/'

      expect(parsiblog.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should build the atom feed of a blog under the scheme and host given', () => {
      const value = {
        scheme: 'http',
        host: 'alice.parsiblog.com',
      }
      const expected = 'http://alice.parsiblog.com/atom/'

      expect(parsiblog.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should build the rss feed on the host of a blog page', () => {
      const value = 'http://alice.parsiblog.ir/Posts/12/'
      const expected = 'http://alice.parsiblog.ir/rss/'
      const pageFeeds = parsiblog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', {}, 'rss')).toBe(expected)
    })

    it('should build the atom feed on the scheme and host given over those of the page', () => {
      const value = 'https://alice.parsiblog.ir/'
      const params = {
        scheme: 'http',
        host: 'alice.parsiblog.com',
      }
      const expected = 'http://alice.parsiblog.com/atom/'
      const pageFeeds = parsiblog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
    })

    it('should return undefined without the page of a blog', () => {
      const value = {}

      expect(parsiblog.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the atom feed of a blog with its hint', () => {
      const value = {
        scheme: 'http',
        host: 'alice.parsiblog.com',
      }
      const expected: FeedEntry = {
        uri: 'http://alice.parsiblog.com/atom/',
        hint: { key: 'parsiblog:posts', format: 'atom' },
      }

      expect(parsiblog.feeds.getFeedEntry('posts', value, 'atom')).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the rss feed under /rss/ and its two .aspx paths', () => {
      const value = {
        scheme: 'http',
        host: 'alice.parsiblog.com',
      }
      const expected: FeedEntry = {
        uri: [
          'http://alice.parsiblog.com/rss/',
          'http://alice.parsiblog.com/RSS.aspx',
          'http://alice.parsiblog.com/Mag/RSS.aspx',
        ],
        hint: { key: 'parsiblog:posts', format: 'rss' },
      }

      expect(parsiblog.feeds.getFeedSpellings('posts', value, 'rss')).toEqual(expected)
    })

    it('should return the atom feed under /atom/ and its .aspx path', () => {
      const value = {
        scheme: 'http',
        host: 'alice.parsiblog.com',
      }
      const expected: FeedEntry = {
        uri: ['http://alice.parsiblog.com/atom/', 'http://alice.parsiblog.com/ATOM.aspx'],
        hint: { key: 'parsiblog:posts', format: 'atom' },
      }

      expect(parsiblog.feeds.getFeedSpellings('posts', value, 'atom')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [parsiblog])).toBe(expected)
    })

    it('should return undefined for an rss feed already on its main URL', () => {
      const value = 'http://alice.parsiblog.com/rss/'

      expect(getMainFeedUrl(value, [parsiblog])).toBeUndefined()
    })

    it('should return undefined for an atom feed already on its main URL', () => {
      const value = 'http://alice.parsiblog.ir/atom/'

      expect(getMainFeedUrl(value, [parsiblog])).toBeUndefined()
    })

    it('should return undefined for an rss feed without the trailing slash', () => {
      const value = 'http://alice.parsiblog.com/rss'

      expect(getMainFeedUrl(value, [parsiblog])).toBeUndefined()
    })

    it('should return undefined for the .aspx path in lowercase', () => {
      const value = 'http://alice.parsiblog.com/rss.aspx'

      expect(getMainFeedUrl(value, [parsiblog])).toBeUndefined()
    })

    it('should return undefined for a feed path on the portal', () => {
      const value = 'http://www.parsiblog.com/RSS.aspx'

      expect(getMainFeedUrl(value, [parsiblog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = parsiblog.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(parsiblog.pages.read(value)).toBeUndefined()
    })
  })
})
