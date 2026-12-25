import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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
    'http://www.kickstarter.com/projects/alice/example/posts.atom',
  ],
  [
    'http://www.kickstarter.com/projects/feed.atom',
    'http://www.kickstarter.com/projects/feed.atom',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://kickstarter.com/projects/alice/example/posts.atom',
    'https://www.kickstarter.com/projects/alice/example/posts.atom',
  ],
  ['https://kickstarter.com/projects/feed.atom', 'https://www.kickstarter.com/projects/feed.atom'],
  ['http://kickstarter.com/pages/example.atom', 'http://www.kickstarter.com/pages/example.atom'],
]

const feedLeftAloneUrls = ['https://kickstarter.com/projects/alice/example']

describe('kickstarter', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(kickstarter, [value, expected], false)
    })

    it('should return undefined for the site blog feed', () => {
      const value = 'https://www.kickstarter.com/blog.atom'

      expect(kickstarter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a curated page', () => {
      const value = 'https://www.kickstarter.com/pages/example'

      expect(kickstarter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project page', () => {
      const value = 'https://www.kickstarter.com/projects/alice/example'

      expect(kickstarter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an updates feed path without a project', () => {
      const value = 'https://www.kickstarter.com/projects/alice/posts.atom'

      expect(kickstarter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a curated page', () => {
      const value = 'https://www.kickstarter.com/pages/example/more.atom'

      expect(kickstarter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the projects feed path on a subdomain', () => {
      const value = 'https://status.kickstarter.com/projects/feed.atom'

      expect(kickstarter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the updates feed path on another host', () => {
      const value = 'https://example.com/projects/alice/example/posts.atom'

      expect(kickstarter.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(kickstarter, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the new projects feed', () => {
      const expected = 'https://www.kickstarter.com/projects/feed.atom'

      expect(kickstarter.getFeedUrl('projects')).toBe(expected)
    })

    it('should build the updates feed of a project', () => {
      const value = {
        creator: 'alice',
        project: 'example',
      }
      const expected = 'https://www.kickstarter.com/projects/alice/example/posts.atom'

      expect(kickstarter.getFeedUrl('updates', { values: value })).toBe(expected)
    })

    it('should build the feed of a curated page', () => {
      const value = { name: 'tees' }
      const expected = 'https://www.kickstarter.com/pages/tees.atom'

      expect(kickstarter.getFeedUrl('page', { values: value })).toBe(expected)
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

      expect(kickstarter.getFeedEntry('updates', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(kickstarter, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(kickstarter.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(kickstarter, [value, expected], true)
      })
    })
  })
})
