import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { github } from './github.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://github.com/alice.atom', { key: 'github:activity' }],
  ['https://github.com/acme/app/releases.atom', { key: 'github:releases' }],
  ['https://github.com/acme/app/commits.atom', { key: 'github:commits' }],
  ['https://github.com/acme/app/tags.atom', { key: 'github:tags' }],
  ['https://github.com/acme/app/wiki.atom', { key: 'github:wiki' }],
  ['https://github.com/alice/wiki/wiki.atom', { key: 'github:wiki' }],
  ['https://github.com/acme/app/discussions.atom', { key: 'github:discussions' }],
  ['https://github.com/orgs/acme/discussions.atom', { key: 'github:discussions' }],
  [
    'https://github.com/acme/app/discussions/categories/q-a.atom',
    { key: 'github:discussion-category' },
  ],
  [
    'https://github.com/orgs/acme/discussions/categories/announcements.atom',
    { key: 'github:discussion-category' },
  ],
  ['https://github.com/acme/app/commits/main.atom', { key: 'github:branch-commits' }],
  ['https://github.com/acme/app/commits/main/LICENSE.atom', { key: 'github:file-history' }],
  [
    'https://github.com/acme/app/commits/main/docs/spec.level-3.version-1.md.atom',
    { key: 'github:file-history' },
  ],
  ['http://github.com/alice.atom', { key: 'github:activity' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.github.com/acme/app/commits/main/LICENSE.atom', { key: 'github:file-history' }],
  ['https://www.github.com/acme/app/wiki.atom', { key: 'github:wiki' }],
]

const feedRefusedValues: Array<string> = [
  'https://github.com/alice',
  'https://github.com/acme/app',
  'https://github.com/acme/app/wiki',
  'https://github.com/acme/app/blob/main/LICENSE',
  'https://github.com/acme/app/commits/main/LICENSE',
  'https://github.com/orgs/acme/discussions/categories/announcements',
  'https://github.com/acme/app/issues.atom',
  'https://gist.github.com/alice.atom',
  'https://example.com/acme/app/wiki.atom',
  'https://example.com/acme/app/commits/main/LICENSE.atom',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://github.com/alice.atom', 'http://github.com/alice.atom'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.github.com/alice.atom', 'http://github.com/alice.atom'],
  ['https://www.github.com/acme/app/wiki.atom', 'https://github.com/acme/app/wiki.atom'],
  [
    'https://www.github.com/acme/app/commits/main/LICENSE.atom',
    'https://github.com/acme/app/commits/main/LICENSE.atom',
  ],
]

const feedLeftAloneUrls = ['https://github.com/acme/app/commits/main/LICENSE.atom/']

describe('github', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(github, [value, expected], false)
    })

    it.each(feedRefusedValues)('should return undefined for %s', (value) => {
      expect(github.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a private activity feed', () => {
      const value = 'https://github.com/alice.private.atom?token=ABC12345'

      expect(github.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a dotted name in place of the owner', () => {
      const value = 'https://github.com/robots.txt.atom'

      expect(github.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a repository feed under a dotted name', () => {
      const value = 'https://github.com/robots.txt/app/releases.atom'

      expect(github.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a discussions feed with its path in another letter case', () => {
      const value = 'https://github.com/Orgs/acme/Discussions.atom'

      expect(github.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(github, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(github.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(github, [value, expected], false)
    })

    it('should keep a feed already on github.com over https', () => {
      const value = 'https://github.com/acme/app/releases.atom'

      expect(github.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a repository page', () => {
      const value = 'http://www.github.com/acme/app'

      expect(github.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a dotted name in place of the owner', () => {
      const value = 'http://www.github.com/robots.txt.atom'

      expect(github.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(github, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the activity feed of an owner', () => {
      const value = github.getFeedUrl('activity', { values: { owner: 'alice' } })
      const expected = 'https://github.com/alice.atom'

      expect(value).toBe(expected)
    })

    it('should build the releases feed of a repository', () => {
      const value = github.getFeedUrl('releases', { values: { owner: 'acme', repo: 'app' } })
      const expected = 'https://github.com/acme/app/releases.atom'

      expect(value).toBe(expected)
    })

    it('should build the commits feed of a repository', () => {
      const value = github.getFeedUrl('commits', { values: { owner: 'acme', repo: 'app' } })
      const expected = 'https://github.com/acme/app/commits.atom'

      expect(value).toBe(expected)
    })

    it('should build the tags feed of a repository', () => {
      const value = github.getFeedUrl('tags', { values: { owner: 'acme', repo: 'app' } })
      const expected = 'https://github.com/acme/app/tags.atom'

      expect(value).toBe(expected)
    })

    it('should build the wiki feed of a repository', () => {
      const value = github.getFeedUrl('wiki', { values: { owner: 'acme', repo: 'app' } })
      const expected = 'https://github.com/acme/app/wiki.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussions feed of a repository', () => {
      const value = github.getFeedUrl('discussions', {
        values: { owner: 'acme', repo: 'app' },
      })
      const expected = 'https://github.com/acme/app/discussions.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussions feed of an organization', () => {
      const value = github.getFeedUrl('discussions', { values: { org: 'acme' } })
      const expected = 'https://github.com/orgs/acme/discussions.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussion category feed of a repository', () => {
      const value = github.getFeedUrl('discussion-category', {
        values: {
          owner: 'acme',
          repo: 'app',
          category: 'q-a',
        },
      })
      const expected = 'https://github.com/acme/app/discussions/categories/q-a.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussion category feed of an organization', () => {
      const value = github.getFeedUrl('discussion-category', {
        values: {
          org: 'acme',
          category: 'announcements',
        },
      })
      const expected = 'https://github.com/orgs/acme/discussions/categories/announcements.atom'

      expect(value).toBe(expected)
    })

    it('should build the commits feed of a branch', () => {
      const value = github.getFeedUrl('branch-commits', {
        values: {
          owner: 'acme',
          repo: 'app',
          branch: 'main',
        },
      })
      const expected = 'https://github.com/acme/app/commits/main.atom'

      expect(value).toBe(expected)
    })

    it('should build the history feed of a nested file', () => {
      const value = github.getFeedUrl('file-history', {
        values: {
          owner: 'acme',
          repo: 'app',
          branch: 'main',
          path: 'src/index.ts',
        },
      })
      const expected = 'https://github.com/acme/app/commits/main/src/index.ts.atom'

      expect(value).toBe(expected)
    })

    it('should encode a space in a file path and keep its slashes', () => {
      const value = github.getFeedUrl('file-history', {
        values: {
          owner: 'acme',
          repo: 'app',
          branch: 'main',
          path: 'docs/release notes.md',
        },
      })
      const expected = 'https://github.com/acme/app/commits/main/docs/release%20notes.md.atom'

      expect(value).toBe(expected)
    })

    it('should return undefined for the activity feed of a dotted name', () => {
      const value = { owner: 'robots.txt' }

      expect(github.getFeedUrl('activity', { values: value })).toBeUndefined()
    })
  })
})
