import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainUrl, expectRead } from './cases.js'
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

const pageCases: Array<PageCase> = [
  [
    'https://scrivener.tenderapp.com/help/discussions/scrivener-3-beta/896-translation-feedback',
    'discussion',
    {
      scheme: 'https',
      host: 'scrivener.tenderapp.com',
      category: 'scrivener-3-beta',
      discussion: '896-translation-feedback',
    },
  ],
  [
    'https://alice.tenderapp.com/',
    'site',
    { site: 'alice', domain: 'tenderapp.com', scheme: 'https' },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing',
    'discussion',
    {
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
      host: 'alice.tenderapp.com',
    },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/new',
    'site',
    { site: 'alice', domain: 'tenderapp.com', scheme: 'https' },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing/edit',
    'site',
    { site: 'alice', domain: 'tenderapp.com', scheme: 'https' },
  ],
  ['https://alice.tenderapp.com/help/kb', 'help', { scheme: 'https', host: 'alice.tenderapp.com' }],
  ['https://tenderapp.com/', 'platform', { scheme: 'https', host: 'tenderapp.com' }],
  ['https://www.tenderapp.com/', 'platform', { scheme: 'https', host: 'www.tenderapp.com' }],
  [
    'https://help.alice.tenderapp.com/',
    'platform',
    { scheme: 'https', host: 'help.alice.tenderapp.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.tenderapp.com/Discussions/questions/123-printing/',
    'discussion',
    {
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
      host: 'alice.tenderapp.com',
    },
  ],
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://support.example.com/discussions/questions/123-printing',
    'discussion',
    {
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
      host: 'support.example.com',
    },
  ],
  [
    'https://support.example.com/help/kb/a',
    'help',
    { scheme: 'https', host: 'support.example.com' },
  ],
]

const feedPageCases: Array<PageCase> = [
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom',
    'discussion',
    {
      host: 'alice.tenderapp.com',
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
    },
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom?discussion_id=123-printing',
    'discussion',
    {
      host: 'alice.tenderapp.com',
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
    },
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom',
    'discussion',
    {
      host: 'alice.tenderapp.com',
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
    },
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom?discussion_id=123-printing',
    'discussion',
    {
      host: 'alice.tenderapp.com',
      category: 'questions',
      discussion: '123-printing',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom',
    'https://alice.tenderapp.com/discussions/questions/123-printing',
  ],
  [
    'https://alice.tenderapp.com/discussions/questions/123-printing.atom?discussion_id=123-printing',
    'https://alice.tenderapp.com/discussions/questions/123-printing',
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom',
    'https://alice.tenderapp.com/help/discussions/questions/123-printing',
  ],
  [
    'https://alice.tenderapp.com/help/discussions/questions/123-printing.atom?discussion_id=123-printing',
    'https://alice.tenderapp.com/help/discussions/questions/123-printing',
  ],
]

describe('tender', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(tender, [value, expected], false)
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

      expect(tender.feeds.getFeedUrl('discussions', { values: value })).toBe(expected)
    })

    it('should build the discussions feed of a site under /help', () => {
      const value = {
        scheme: 'https',
        host: 'alice.tenderapp.com',
        base: ['help'],
      }
      const expected = 'https://alice.tenderapp.com/help/discussions.atom'

      expect(tender.feeds.getFeedUrl('discussions', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
      }
      const expected = 'https://support.example.com/comments/recent.atom'

      expect(tender.feeds.getFeedUrl('comments', { values: value })).toBe(expected)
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

      expect(tender.feeds.getFeedUrl('discussion', { values: value })).toBe(expected)
    })

    it('should build the feed of the discussion a page names', () => {
      const value = 'https://alice.tenderapp.com/discussions/questions/123-caf%C3%A9'
      const page = tender.pages.readUrl(value)
      const expected =
        'https://alice.tenderapp.com/discussions/questions/123-caf%C3%A9.atom?discussion_id=123-caf%C3%A9'

      expect(tender.feeds.getFeedUrl('discussion', { values: page?.values ?? {} })).toBe(expected)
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

    it('should return undefined for a discussion feed of the new discussion form', () => {
      const value = {
        scheme: 'https',
        host: 'support.example.com',
        category: 'questions',
        discussion: 'new',
      }

      expect(tender.feeds.getFeedUrl('discussion', { values: value })).toBeUndefined()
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

      expect(tender.feeds.getFeedSpellings('discussion', { values: value })).toEqual(expected)
    })

    it('should return the root and /help spellings of the discussions feed of a /help page', () => {
      const value = 'https://support.example.com/help/kb'
      const expected: FeedSpellings = {
        uri: [
          'https://support.example.com/discussions.atom',
          'https://support.example.com/help/discussions.atom',
        ],
        hint: { key: 'tender:discussions' },
      }
      const page = tender.pages.readUrl(value, { isAnyHost: true })
      const spellings = tender.feeds.getFeedSpellings('discussions', { values: page?.values })

      expect(spellings).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [tender])).toBeUndefined()
    })

    it('should write the discussions feed under /help at its root spelling', () => {
      const value = 'https://alice.tenderapp.com/help/discussions.atom'
      const expected = 'https://alice.tenderapp.com/discussions.atom'

      expect(getMainFeedUrl(value, [tender])).toBe(expected)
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

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(tender.pages, [value, key, params], false)
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(tender.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(tender.pages, [value, key, params], false)
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(tender.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should read a discussion under the root a settings script names', () => {
      const value = 'https://support.example.com/help/discussions/questions/123-printing'
      const options = { base: '/help' }
      const expected = {
        category: 'questions',
        discussion: '123-printing',
        scheme: 'https',
        host: 'support.example.com',
        base: ['help'],
      }
      const page = tender.pages.readUrl(value, options)

      expect(page?.values).toEqual(expected)
    })

    it('should return undefined for a page of a custom domain outside /help', () => {
      const value = 'https://support.example.com/kb'
      const options = { isAnyHost: true }

      expect(tender.pages.readUrl(value, options)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(tender.pages, [value, key, params], true)
      })
    })
  })
})
