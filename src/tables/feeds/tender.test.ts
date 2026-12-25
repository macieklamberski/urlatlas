import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { tender } from './tender.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.tenderapp.com/discussions.atom', { key: 'tender:discussions' }],
  ['https://alice.tenderapp.com/help/discussions.atom', { key: 'tender:discussions' }],
  ['https://alice.tenderapp.com/comments/recent.atom', { key: 'tender:comments' }],
  ['https://alice.tenderapp.com/help/comments/recent.atom', { key: 'tender:comments' }],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom?discussion_id=123-printing',
    { key: 'tender:discussion' },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom',
    { key: 'tender:discussion' },
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom',
    { key: 'tender:discussion' },
  ],
  [
    'http://alice.tenderapp.com/help/discussions/questions/123-printing.atom?discussion_id=123-printing',
    { key: 'tender:discussion' },
  ],
]

const feedLeftAloneUrls = [
  'https://alice.tenderapp.com/discussions.atom/',
  'https://alice.tenderapp.com/comments/recent.atom/',
  'https://alice.tenderapp.com/discussions/questions/123-printing.atom/',
]

describe('tender', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(tender, [value, expected], false)
    })

    it('should return undefined for a discussion page', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-printing'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the front page of a site', () => {
      const value = 'https://alice.tenderapp.com/'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the new discussion form in place of a discussion', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/new.atom'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the new discussion form under /help', () => {
      const value = 'https://alice.tenderapp.com/help/discussions/questions/new.atom'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the discussions feed as RSS', () => {
      const value = 'https://alice.tenderapp.com/discussions.rss'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a root other than /help', () => {
      const value = 'https://alice.tenderapp.com/support/discussions.atom'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://tenderapp.com/discussions.atom'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.tenderapp.com/discussions.atom'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://help.alice.tenderapp.com/discussions.atom'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://support.example.com/discussions.atom'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(tender.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the discussions feed of a site on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
      }
      const expected = 'https://support.example.com/discussions.atom'

      expect(tender.getFeedUrl('discussions', { values: value })).toBe(expected)
    })

    it('should build the discussions feed of a site under /help', () => {
      const value = {
        scheme: 'https',
        host: 'alice.tenderapp.com',
        base: ['help'],
      }
      const expected = 'https://alice.tenderapp.com/help/discussions.atom'

      expect(tender.getFeedUrl('discussions', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
      }
      const expected = 'https://support.example.com/comments/recent.atom'

      expect(tender.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a discussion with the discussion repeated as its id', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: '123-printing',
      }
      const expected =
        'https://support.example.com/discussions/questions/123-printing.atom?discussion_id=123-printing'

      expect(tender.getFeedUrl('discussion', { values: value })).toBe(expected)
    })

    it('should build the discussions feed of the site a page is on', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-printing'
      const expected = 'https://alice.tenderapp.com/discussions.atom'
      const pageFeeds = tender.forSite(value)

      expect(pageFeeds?.getFeedUrl('discussions')).toBe(expected)
    })

    it('should build the comments feed of the site a page is on', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-printing'
      const expected = 'https://alice.tenderapp.com/comments/recent.atom'
      const pageFeeds = tender.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should return undefined for a discussion feed of the new discussion form', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: 'new',
      }

      expect(tender.getFeedUrl('discussion', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the feed of a discussion with the discussion repeated as its id', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: '123-printing',
      }
      const expected: FeedEntry = {
        uri: 'https://support.example.com/discussions/questions/123-printing.atom?discussion_id=123-printing',
        hint: { key: 'tender:discussion' },
      }

      expect(tender.getFeedSpellings('discussion', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(tender.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should write the discussions feed under /help at its root spelling', () => {
      const value = 'https://alice.tenderapp.com/help/discussions.atom'
      const expected = 'https://alice.tenderapp.com/discussions.atom'

      expect(tender.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a discussion feed already on its main URL', () => {
      const value =
        'https://alice.tenderapp.com/discussions/questions/123-printing.atom?discussion_id=123-printing'

      expect(tender.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a discussion feed without its id on its own main URL', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-printing.atom'

      expect(tender.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for the new discussion form over http', () => {
      const value = 'http://alice.tenderapp.com/discussions/questions/new.atom'

      expect(tender.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://support.example.com/discussions.atom'

      expect(tender.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
