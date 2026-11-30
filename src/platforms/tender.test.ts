import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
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
      expect(tender.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a discussion page', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-printing'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the front page of a site', () => {
      const value = 'https://alice.tenderapp.com/'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the new discussion form in place of a discussion', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/new.atom'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the new discussion form under /help', () => {
      const value = 'https://alice.tenderapp.com/help/discussions/questions/new.atom'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the discussions feed as RSS', () => {
      const value = 'https://alice.tenderapp.com/discussions.rss'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a root other than /help', () => {
      const value = 'https://alice.tenderapp.com/support/discussions.atom'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://tenderapp.com/discussions.atom'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.tenderapp.com/discussions.atom'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://help.alice.tenderapp.com/discussions.atom'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://support.example.com/discussions.atom'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(tender.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the discussions feed of a site on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
      }
      const expected = 'https://support.example.com/discussions.atom'

      expect(tender.feeds.getFeedUrl('discussions', value)).toBe(expected)
    })

    it('should build the discussions feed of a site under /help', () => {
      const value = {
        scheme: 'https',
        host: 'alice.tenderapp.com',
        base: ['help'],
      }
      const expected = 'https://alice.tenderapp.com/help/discussions.atom'

      expect(tender.feeds.getFeedUrl('discussions', value)).toBe(expected)
    })

    it('should build the comments feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
      }
      const expected = 'https://support.example.com/comments/recent.atom'

      expect(tender.feeds.getFeedUrl('comments', value)).toBe(expected)
    })

    it('should build the feed of a discussion with its id', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: '123-printing',
        discussionId: '123-printing',
      }
      const expected =
        'https://support.example.com/discussions/questions/123-printing.atom?discussion_id=123-printing'

      expect(tender.feeds.getFeedUrl('discussion', value)).toBe(expected)
    })

    it('should build the feed of a discussion without its id', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: '123-printing',
      }
      const expected = 'https://support.example.com/discussions/questions/123-printing.atom'

      expect(tender.feeds.getFeedUrl('discussion', value)).toBe(expected)
    })

    it('should encode a non-ASCII discussion', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: '123-café',
        discussionId: '123-café',
      }
      const expected =
        'https://support.example.com/discussions/questions/123-caf%C3%A9.atom?discussion_id=123-caf%C3%A9'

      expect(tender.feeds.getFeedUrl('discussion', value)).toBe(expected)
    })

    it('should build the discussions feed of the site a page is on', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-printing'
      const expected = 'https://alice.tenderapp.com/discussions.atom'
      const pageFeeds = tender.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('discussions')).toBe(expected)
    })

    it('should build the comments feed of the site a page is on', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-printing'
      const expected = 'https://alice.tenderapp.com/comments/recent.atom'
      const pageFeeds = tender.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should return undefined for the discussions feed without a host', () => {
      const value = {}

      expect(tender.feeds.getFeedUrl('discussions', value)).toBeUndefined()
    })

    it('should return undefined for a discussion feed of the new discussion form', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: 'new',
      }

      expect(tender.feeds.getFeedUrl('discussion', value)).toBeUndefined()
    })

    it('should return undefined for a discussion feed without a discussion', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
      }

      expect(tender.feeds.getFeedUrl('discussion', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the feed of a discussion with its id alone when the id is known', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: '123-printing',
        discussionId: '123-printing',
      }
      const expected: FeedEntry = {
        uri: 'https://support.example.com/discussions/questions/123-printing.atom?discussion_id=123-printing',
        hint: { key: 'tender:discussion' },
      }

      expect(tender.feeds.getFeedSpellings('discussion', value)).toEqual(expected)
    })

    it('should return the feed of a discussion without its id when no id is given', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: '123-printing',
      }
      const expected: FeedEntry = {
        uri: 'https://support.example.com/discussions/questions/123-printing.atom',
        hint: { key: 'tender:discussion' },
      }

      expect(tender.feeds.getFeedSpellings('discussion', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [tender])).toBeUndefined()
    })

    it('should keep the discussions feed already on its main URL', () => {
      const value = 'https://alice.tenderapp.com/discussions.atom'

      expect(getMainFeedUrl(value, [tender])).toBe(value)
    })

    it('should keep a discussion feed already on its main URL', () => {
      const value =
        'https://alice.tenderapp.com/discussions/questions/123-printing.atom?discussion_id=123-printing'

      expect(getMainFeedUrl(value, [tender])).toBe(value)
    })

    it('should keep a discussion feed without its id on its own main URL', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-printing.atom'

      expect(getMainFeedUrl(value, [tender])).toBe(value)
    })

    it('should return undefined for the new discussion form over http', () => {
      const value = 'http://alice.tenderapp.com/discussions/questions/new.atom'

      expect(getMainFeedUrl(value, [tender])).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://support.example.com/discussions.atom'

      expect(getMainFeedUrl(value, [tender])).toBeUndefined()
    })
  })
})
