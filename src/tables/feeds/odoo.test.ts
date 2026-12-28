import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { odoo } from './odoo.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://acme.odoo.com/blog/news-1/feed', { key: 'odoo:blog', format: 'atom' }],
  ['https://acme.odoo.com/fr/blog/news-1/feed', { key: 'odoo:blog', format: 'atom' }],
  ['https://acme.odoo.com/fr_FR/blog/actualites-5/feed', { key: 'odoo:blog', format: 'atom' }],
  ['http://acme.odoo.com/en_GB/blog/news-2/feed', { key: 'odoo:blog', format: 'atom' }],
  ['https://acme.odoo.com/es_419/blog/news-1/feed', { key: 'odoo:blog', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://acme.odoo.com/blog/1/feed/', { key: 'odoo:blog', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://acme.odoo.com/blog/1/feed/', 'http://acme.odoo.com/blog/1/feed'],
]

describe('odoo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(odoo, [value, expected], false)
    })

    it('should return undefined for a feed under a prefix that names no language', () => {
      const value = 'https://acme.odoo.com/xx/blog/news-1/feed'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a word in place of the language', () => {
      const value = 'https://acme.odoo.com/shop/blog/news-1/feed'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page on a database subdomain', () => {
      const value = 'https://acme.odoo.com/blog/news-1'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a blog', () => {
      const value = 'https://acme.odoo.com/blog/feed'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blog/news-1/feed'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://odoo.com/blog/news-1/feed'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.odoo.com/blog/odoo-news-5/feed'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://shop.acme.odoo.com/blog/news-1/feed'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(odoo.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(odoo, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed on a database subdomain', () => {
      const value = { blog: 'news-1' }
      const expected = 'https://acme.odoo.com/blog/news-1/feed'
      const pageFeeds = odoo.forSite('https://acme.odoo.com/blog/news-1/a-post-12')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme and build the bare feed when no language is passed', () => {
      const value = { blog: 'news-1' }
      const expected = 'http://acme.odoo.com/blog/news-1/feed'
      const pageFeeds = odoo.forSite('http://acme.odoo.com/fr/blog/news-1')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the language the page values carry', () => {
      const value = {
        language: 'fr_FR',
        blog: 'actualites-5',
      }
      const expected = 'https://example.com/fr_FR/blog/actualites-5/feed'
      const pageFeeds = odoo.forSite('https://example.com/fr_FR/blog/actualites-5')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the blog feed on a custom domain', () => {
      const value = { blog: 'news-1' }
      const expected = 'https://www.example.com/blog/news-1/feed'
      const pageFeeds = odoo.forSite('https://www.example.com/blog/news-1')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed of a site with its hint', () => {
      const value = { blog: 'news-1' }
      const expected: FeedEntry = {
        uri: 'https://acme.odoo.com/blog/news-1/feed',
        hint: { key: 'odoo:blog', format: 'atom' },
      }
      const pageFeeds = odoo.forSite('https://acme.odoo.com/blog/news-1')

      expect(pageFeeds?.getFeedEntry('blog', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(odoo, [value, expected], false)
    })

    it('should keep a blog feed over http, which is no alias of https', () => {
      const value = 'http://acme.odoo.com/blog/news-1/feed'

      expect(odoo.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a feed under a language, which is no alias of the bare feed', () => {
      const value = 'https://acme.odoo.com/fr_FR/blog/news-1/feed'

      expect(odoo.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed under a prefix that names no language', () => {
      const value = 'https://acme.odoo.com/xx/blog/news-1/feed'

      expect(odoo.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blog/news-1/feed'

      expect(odoo.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(odoo, [value, expected], true)
      })
    })
  })
})
