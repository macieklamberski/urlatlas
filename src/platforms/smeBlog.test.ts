import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { smeBlog } from './smeBlog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://blog.sme.sk/rss', { key: 'sme-blog:site' }],
  ['https://blog.sme.sk/rss?vr=1', { key: 'sme-blog:site' }],
  ['http://blog.sme.sk/rss', { key: 'sme-blog:site' }],
  ['https://blog.sme.sk/alice/rss', { key: 'sme-blog:posts' }],
  ['http://blog.sme.sk/alice/rss', { key: 'sme-blog:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://blog.sme.sk/rss', 'https://blog.sme.sk/rss'],
  ['http://blog.sme.sk/alice/rss', 'https://blog.sme.sk/alice/rss'],
]

const feedLeftAloneUrls = ['https://blog.sme.sk/alice/rss/']

const pageCases: Array<PageCase> = [
  ['https://blog.sme.sk/alice', 'blog', { username: 'alice' }],
  ['https://blog.sme.sk/bob/', 'blog', { username: 'bob' }],
  [
    'https://blog.sme.sk/alice/cestovanie/nove-zazitky-mestskeho-chlapca-z-rakuskeho-gazdovstva-4-4',
    'blog',
    {
      username: 'alice',
    },
  ],
  ['https://blog.sme.sk/', 'home', {}],
  ['http://blog.sme.sk/', 'home', {}],
  ['http://blog.sme.sk/alice', 'blog', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://www.sme.sk/',
  'https://example.com/alice',
  'https://example.com/',
  'not-a-url',
]

describe('smeBlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = smeBlog.feeds.readUrl(value)

      expect(smeBlog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.sme.sk/alice'

      expect(smeBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://blog.sme.sk/'

      expect(smeBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post', () => {
      const value = 'https://blog.sme.sk/alice/politika/example-post'

      expect(smeBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a blog section', () => {
      const value = 'https://blog.sme.sk/alice/politika/rss'

      expect(smeBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host of sme.sk', () => {
      const value = 'https://www.sme.sk/rss'

      expect(smeBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(smeBlog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the site feed', () => {
      const expected = 'https://blog.sme.sk/rss'

      expect(smeBlog.feeds.getFeedUrl('site')).toBe(expected)
    })

    it('should build the posts feed of a blog', () => {
      const value = { username: 'alice' }
      const expected = 'https://blog.sme.sk/alice/rss'

      expect(smeBlog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = { username: 'alice novak' }
      const expected = 'https://blog.sme.sk/alice%20novak/rss'

      expect(smeBlog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(smeBlog.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://blog.sme.sk/alice/rss',
        hint: { key: 'sme-blog:posts' },
      }

      expect(smeBlog.feeds.getFeedEntry('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [smeBlog])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = smeBlog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [smeBlog])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep the site feed already on its main URL', () => {
      const value = 'https://blog.sme.sk/rss'

      expect(getMainFeedUrl(value, [smeBlog])).toBe(value)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://blog.sme.sk/alice/rss'

      expect(getMainFeedUrl(value, [smeBlog])).toBe(value)
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://blog.sme.sk/alice'

      expect(getMainFeedUrl(value, [smeBlog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = smeBlog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(smeBlog.pages.readUrl(value)).toBeUndefined()
    })
  })
})
