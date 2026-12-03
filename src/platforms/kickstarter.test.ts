import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { kickstarter } from './kickstarter.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.kickstarter.com/projects/alice/example/posts.atom', { key: 'kickstarter:updates' }],
  ['https://www.kickstarter.com/projects/12345/example/posts.atom', { key: 'kickstarter:updates' }],
  ['http://www.kickstarter.com/projects/alice/example/posts.atom', { key: 'kickstarter:updates' }],
  ['https://www.kickstarter.com/projects/feed.atom', { key: 'kickstarter:projects' }],
  ['http://www.kickstarter.com/projects/feed.atom', { key: 'kickstarter:projects' }],
  ['https://www.kickstarter.com/pages/example.atom', { key: 'kickstarter:page' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://kickstarter.com/projects/alice/example/posts.atom', { key: 'kickstarter:updates' }],
  ['https://kickstarter.com/projects/feed.atom', { key: 'kickstarter:projects' }],
  ['http://kickstarter.com/pages/example.atom', { key: 'kickstarter:page' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.kickstarter.com/projects/alice/example/posts.atom',
    'https://www.kickstarter.com/projects/alice/example/posts.atom',
  ],
  [
    'http://www.kickstarter.com/projects/feed.atom',
    'https://www.kickstarter.com/projects/feed.atom',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://kickstarter.com/projects/alice/example/posts.atom',
    'https://www.kickstarter.com/projects/alice/example/posts.atom',
  ],
  ['https://kickstarter.com/projects/feed.atom', 'https://www.kickstarter.com/projects/feed.atom'],
  ['http://kickstarter.com/pages/example.atom', 'https://www.kickstarter.com/pages/example.atom'],
]

const feedMainUrls = [
  'https://www.kickstarter.com/projects/alice/example/posts.atom',
  'https://www.kickstarter.com/projects/feed.atom',
  'https://www.kickstarter.com/pages/example.atom',
]

const feedLeftAloneUrls = ['https://kickstarter.com/projects/alice/example']

const pageCases: Array<PageCase> = [
  [
    'https://www.kickstarter.com/projects/creator/project',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  ['https://www.kickstarter.com/pages/example', 'page', { name: 'example' }],
  ['https://www.kickstarter.com/discover', 'home', {}],
  [
    'https://www.kickstarter.com/projects/alicesplace/alices-place',
    'project',
    { creator: 'alicesplace', project: 'alices-place' },
  ],
  [
    'https://www.kickstarter.com/projects/alicesplace/alices-place/description',
    'project',
    { creator: 'alicesplace', project: 'alices-place' },
  ],
  ['https://www.kickstarter.com/', 'home', {}],
  ['https://www.kickstarter.com/help', 'home', {}],
  [
    'https://www.kickstarter.com/projects/creator/project?ref=discovery',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  [
    'https://www.kickstarter.com/projects/creator/project/',
    'project',
    { creator: 'creator', project: 'project' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://kickstarter.com/projects/creator/project',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  ['https://kickstarter.com/discover', 'home', {}],
  ['https://kickstarter.com', 'home', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com',
  'not-a-url',
]

describe('kickstarter', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = kickstarter.feeds.readUrl(value)

      expect(kickstarter.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the site blog feed', () => {
      const value = 'https://www.kickstarter.com/blog.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a curated page', () => {
      const value = 'https://www.kickstarter.com/pages/example'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project page', () => {
      const value = 'https://www.kickstarter.com/projects/alice/example'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an updates feed path without a project', () => {
      const value = 'https://www.kickstarter.com/projects/alice/posts.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a curated page', () => {
      const value = 'https://www.kickstarter.com/pages/example/more.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the projects feed path on a subdomain', () => {
      const value = 'https://status.kickstarter.com/projects/feed.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the updates feed path on another host', () => {
      const value = 'https://example.com/projects/alice/example/posts.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(kickstarter.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the new projects feed', () => {
      const expected = 'https://www.kickstarter.com/projects/feed.atom'

      expect(kickstarter.feeds.getFeedUrl('projects')).toBe(expected)
    })

    it('should build the updates feed of a project', () => {
      const value = {
        creator: 'alice',
        project: 'example',
      }
      const expected = 'https://www.kickstarter.com/projects/alice/example/posts.atom'

      expect(kickstarter.feeds.getFeedUrl('updates', { values: value })).toBe(expected)
    })

    it('should return undefined for the updates feed without a project', () => {
      const value = { creator: 'alice' }

      expect(kickstarter.feeds.getFeedUrl('updates', { values: value })).toBeUndefined()
    })

    it('should return undefined for the updates feed without a creator', () => {
      const value = { project: 'example' }

      expect(kickstarter.feeds.getFeedUrl('updates', { values: value })).toBeUndefined()
    })

    it('should build the feed of a curated page', () => {
      const value = { name: 'tees' }
      const expected = 'https://www.kickstarter.com/pages/tees.atom'

      expect(kickstarter.feeds.getFeedUrl('page', { values: value })).toBe(expected)
    })

    it('should return undefined for the curated page feed without a name', () => {
      const value = {}

      expect(kickstarter.feeds.getFeedUrl('page', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the updates feed of a project with its hint', () => {
      const value = {
        creator: 'alice',
        project: 'example',
      }
      const expected: FeedEntry = {
        uri: 'https://www.kickstarter.com/projects/alice/example/posts.atom',
        hint: { key: 'kickstarter:updates' },
      }

      expect(kickstarter.feeds.getFeedEntry('updates', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = kickstarter.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [kickstarter])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = kickstarter.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [kickstarter])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [kickstarter])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [kickstarter])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.kickstarter.com/Projects/alicesplace/alices-place'
      const expected = 'project'
      const page = kickstarter.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = kickstarter.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(kickstarter.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = kickstarter.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
