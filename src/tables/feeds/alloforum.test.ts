import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
import { alloforum } from './alloforum.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.alloforum.com/derniers-sujets.xml', { key: 'alloforum:latest-topics' }],
  [
    'https://example.alloforum.com/derniers-sujets-sample-category-c12.xml',
    { key: 'alloforum:category' },
  ],
  [
    'https://example.alloforum.com/derniers-sujets-sample-category-c12-board-s34.xml',
    { key: 'alloforum:subcategory' },
  ],
]

describe('alloforum', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(alloforum, [value, expected], false)
    })

    it('should return the subcategory hint for a subcategory with a hyphenated slug', () => {
      const value =
        'https://example.alloforum.com/derniers-sujets-sample-category-c12-sample-board-s34.xml'
      const expected: FeedHint = { key: 'alloforum:subcategory' }

      expect(alloforum.getFeedHint(value)).toEqual(expected)
    })

    it('should return the latest topics hint for a forum named by digits', () => {
      const value = 'https://1234.alloforum.com/derniers-sujets.xml'
      const expected: FeedHint = { key: 'alloforum:latest-topics' }

      expect(alloforum.getFeedHint(value)).toEqual(expected)
    })

    it('should return the category hint for a category feed over http', () => {
      const value = 'http://1234.alloforum.com/derniers-sujets-sample-category-c12.xml'
      const expected: FeedHint = { key: 'alloforum:category' }

      expect(alloforum.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a category page', () => {
      const value = 'https://example.alloforum.com/sample-category-c12-1.html'

      expect(alloforum.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a forum', () => {
      const value = 'https://example.alloforum.com/'

      expect(alloforum.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.alloforum.com/derniers-sujets.xml'

      expect(alloforum.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://alloforum.com/derniers-sujets.xml'

      expect(alloforum.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.alloforum.com/derniers-sujets.xml'

      expect(alloforum.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a domain ending in alloforum.com', () => {
      const value = 'https://example.notalloforum.com/derniers-sujets.xml'

      expect(alloforum.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/derniers-sujets.xml'

      expect(alloforum.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the subcategory id', () => {
      const value =
        'https://example.alloforum.com/derniers-sujets-sample-category-c12-sample-board-sabc.xml'

      expect(alloforum.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the latest topics feed of a forum', () => {
      const value = 'https://example.alloforum.com/'
      const expected = 'https://example.alloforum.com/derniers-sujets.xml'
      const pageFeeds = alloforum.forSite(value)

      expect(pageFeeds?.getFeedUrl('latest-topics')).toBe(expected)
    })

    it('should keep the scheme of an http forum', () => {
      const value = 'http://1234.alloforum.com/'
      const expected = 'http://1234.alloforum.com/derniers-sujets.xml'
      const pageFeeds = alloforum.forSite(value)

      expect(pageFeeds?.getFeedUrl('latest-topics')).toBe(expected)
    })

    it('should build the category feed from its slug and id', () => {
      const value = 'https://example.alloforum.com/sample-category-c12-2.html'
      const params = {
        slug: 'sample-category',
        categoryId: '12',
      }
      const expected = 'https://example.alloforum.com/derniers-sujets-sample-category-c12.xml'
      const pageFeeds = alloforum.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params })).toBe(expected)
    })

    it('should build the subcategory feed from both slugs and ids', () => {
      const value = 'https://example.alloforum.com/sample-category-c12-sample-board-s34-1.html'
      const params = {
        slug: 'sample-category',
        categoryId: '12',
        subcategorySlug: 'sample-board',
        subcategoryId: '34',
      }
      const expected =
        'https://example.alloforum.com/derniers-sujets-sample-category-c12-sample-board-s34.xml'
      const pageFeeds = alloforum.forSite(value)

      expect(pageFeeds?.getFeedUrl('subcategory', { values: params })).toBe(expected)
    })

    it('should return undefined for a subcategory with a word in place of its id', () => {
      const value = 'https://example.alloforum.com/'
      const params = {
        slug: 'sample-category',
        categoryId: '12',
        subcategorySlug: 'sample-board',
        subcategoryId: 'abc',
      }
      const pageFeeds = alloforum.forSite(value)

      expect(pageFeeds?.getFeedUrl('subcategory', { values: params })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the category feed with its hint', () => {
      const value = 'https://example.alloforum.com/sample-category-c12-1.html'
      const params = {
        slug: 'sample-category',
        categoryId: '12',
      }
      const expected: FeedEntry = {
        uri: 'https://example.alloforum.com/derniers-sujets-sample-category-c12.xml',
        hint: { key: 'alloforum:category' },
      }
      const pageFeeds = alloforum.forSite(value)

      expect(pageFeeds?.getFeedEntry('category', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a feed over https', () => {
      const value = 'https://example.alloforum.com/derniers-sujets.xml'

      expect(alloforum.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a feed over http', () => {
      const value = 'http://example.alloforum.com/derniers-sujets-sample-category-c12.xml'

      expect(alloforum.getMainFeedUrl(value)).toBe(value)
    })
  })
})
