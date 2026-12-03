import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { travellerspoint } from './travellerspoint.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alicetravels.travellerspoint.com/atom.xml', { key: 'travellerspoint:posts' }],
  ['http://alicetravels.travellerspoint.com/atom.xml', { key: 'travellerspoint:posts' }],
  ['https://alicetravels.travellerspoint.com/rss.xml', { key: 'travellerspoint:posts' }],
  ['http://alicetravels.travellerspoint.com/rss.xml', { key: 'travellerspoint:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://alicetravels.travellerspoint.com/rss.xml',
    'https://alicetravels.travellerspoint.com/atom.xml',
  ],
  [
    'http://alicetravels.travellerspoint.com/rss.xml',
    'http://alicetravels.travellerspoint.com/atom.xml',
  ],
]

const feedMainUrls = [
  'https://alicetravels.travellerspoint.com/atom.xml',
  'http://alicetravels.travellerspoint.com/atom.xml',
]

const feedLeftAloneUrls = [
  'https://alicetravels.travellerspoint.com/426/',
  'https://www.travellerspoint.com/rss.xml',
]

const pageCases: Array<PageCase> = [
  [
    'https://alicetravels.travellerspoint.com/',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'https' },
  ],
  [
    'https://alicetravels.travellerspoint.com/426/',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'https' },
  ],
  [
    'https://alicetravels.travellerspoint.com/co/4/',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'https' },
  ],
  [
    'http://alicetravels.travellerspoint.com/',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'http' },
  ],
  [
    'https://alicetravels.travellerspoint.com/rss.xml',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.travellerspoint.com/',
  'https://www.travellerspoint.com/blog.cfm',
  'https://travellerspoint.com/',
  'https://alicetravels.example.com/',
  'https://www.travellerspoint.com/',
  'https://example.com/',
  'not-a-url',
]

describe('travellerspoint', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = travellerspoint.feeds.readUrl(value)

      expect(travellerspoint.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alicetravels.travellerspoint.com/426/'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file', () => {
      const value = 'https://alicetravels.travellerspoint.com/feed.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site host', () => {
      const value = 'https://www.travellerspoint.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the apex domain', () => {
      const value = 'https://travellerspoint.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alicetravels.travellerspoint.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://alicetravels.example.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://alicetravels.travellerspoint.com/426/'
      const expected = 'https://alicetravels.travellerspoint.com/atom.xml'
      const pageFeeds = travellerspoint.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alicetravels.travellerspoint.com/'
      const expected = 'http://alicetravels.travellerspoint.com/atom.xml'
      const pageFeeds = travellerspoint.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(travellerspoint.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed at atom.xml and at rss.xml', () => {
      const value = 'https://alicetravels.travellerspoint.com/426/'
      const expected: FeedSpellings = {
        uri: [
          'https://alicetravels.travellerspoint.com/atom.xml',
          'https://alicetravels.travellerspoint.com/rss.xml',
        ],
        hint: { key: 'travellerspoint:posts' },
      }
      const pageFeeds = travellerspoint.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = travellerspoint.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [travellerspoint])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = travellerspoint.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [travellerspoint])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [travellerspoint])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = travellerspoint.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(travellerspoint.pages.readUrl(value)).toBeUndefined()
    })
  })
})
