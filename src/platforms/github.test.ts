import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { github } from './github.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://github.com/alice.atom', { key: 'github:activity' }],
  ['https://github.com/alice.private.atom?token=ABC12345', { key: 'github:private-activity' }],
  ['https://github.com/alice.private.atom', { key: 'github:private-activity' }],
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
  ['https://github.com/acme/app/commits/main/LICENSE.atom/', { key: 'github:file-history' }],
  ['https://www.github.com/acme/app/commits/main/LICENSE.atom', { key: 'github:file-history' }],
  ['https://www.github.com/acme/app/wiki.atom', { key: 'github:wiki' }],
  ['http://github.com/alice.atom', { key: 'github:activity' }],
  ['https://github.com/Orgs/acme/Discussions.atom', { key: 'github:discussions' }],
]

const refusedValues: Array<string> = [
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

const mainUrlCases: Array<[string, string]> = [
  ['http://github.com/alice.atom', 'https://github.com/alice.atom'],
  ['http://www.github.com/alice.atom', 'https://github.com/alice.atom'],
  ['https://www.github.com/acme/app/wiki.atom', 'https://github.com/acme/app/wiki.atom'],
  [
    'https://www.github.com/acme/app/commits/main/LICENSE.atom',
    'https://github.com/acme/app/commits/main/LICENSE.atom',
  ],
]

describe('github', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(github.feeds.getFeedHint(value)).toEqual(expected)
    })

    it.each(refusedValues)('should return undefined for %s', (value) => {
      expect(github.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a dotted name in place of the owner', () => {
      const value = 'https://github.com/robots.txt.atom'

      expect(github.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a repository feed under a dotted name', () => {
      const value = 'https://github.com/robots.txt/app/releases.atom'

      expect(github.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a repository feed under the organizations route', () => {
      const value = 'https://github.com/orgs/acme/releases.atom'

      expect(github.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [github])).toBe(expected)
    })

    it('should return undefined for a feed already on github.com over https', () => {
      const value = 'https://github.com/acme/app/releases.atom'

      expect(getMainFeedUrl(value, [github])).toBeUndefined()
    })

    it('should return undefined for a repository page', () => {
      const value = 'http://www.github.com/acme/app'

      expect(getMainFeedUrl(value, [github])).toBeUndefined()
    })

    it('should return undefined for a dotted name in place of the owner', () => {
      const value = 'http://www.github.com/robots.txt.atom'

      expect(getMainFeedUrl(value, [github])).toBeUndefined()
    })

    it('should return undefined for a repository feed under the organizations route', () => {
      const value = 'https://www.github.com/orgs/acme/releases.atom'

      expect(getMainFeedUrl(value, [github])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the activity feed of an owner', () => {
      const value = github.feeds.getFeedUrl('activity', { owner: 'alice' })
      const expected = 'https://github.com/alice.atom'

      expect(value).toBe(expected)
    })

    it('should build the private activity feed with its token', () => {
      const value = github.feeds.getFeedUrl('private-activity', {
        owner: 'alice',
        token: 'ABC12345',
      })
      const expected = 'https://github.com/alice.private.atom?token=ABC12345'

      expect(value).toBe(expected)
    })

    it('should build the private activity feed without a token', () => {
      const value = github.feeds.getFeedUrl('private-activity', { owner: 'alice' })
      const expected = 'https://github.com/alice.private.atom'

      expect(value).toBe(expected)
    })

    it('should build the releases feed of a repository', () => {
      const value = github.feeds.getFeedUrl('releases', { owner: 'acme', repo: 'app' })
      const expected = 'https://github.com/acme/app/releases.atom'

      expect(value).toBe(expected)
    })

    it('should build the commits feed of a repository', () => {
      const value = github.feeds.getFeedUrl('commits', { owner: 'acme', repo: 'app' })
      const expected = 'https://github.com/acme/app/commits.atom'

      expect(value).toBe(expected)
    })

    it('should build the tags feed of a repository', () => {
      const value = github.feeds.getFeedUrl('tags', { owner: 'acme', repo: 'app' })
      const expected = 'https://github.com/acme/app/tags.atom'

      expect(value).toBe(expected)
    })

    it('should build the wiki feed of a repository', () => {
      const value = github.feeds.getFeedUrl('wiki', { owner: 'acme', repo: 'app' })
      const expected = 'https://github.com/acme/app/wiki.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussions feed of a repository', () => {
      const value = github.feeds.getFeedUrl('discussions', { owner: 'acme', repo: 'app' })
      const expected = 'https://github.com/acme/app/discussions.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussions feed of an organization', () => {
      const value = github.feeds.getFeedUrl('discussions', { org: 'acme' })
      const expected = 'https://github.com/orgs/acme/discussions.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussion category feed of a repository', () => {
      const value = github.feeds.getFeedUrl('discussion-category', {
        owner: 'acme',
        repo: 'app',
        category: 'q-a',
      })
      const expected = 'https://github.com/acme/app/discussions/categories/q-a.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussion category feed of an organization', () => {
      const value = github.feeds.getFeedUrl('discussion-category', {
        org: 'acme',
        category: 'announcements',
      })
      const expected = 'https://github.com/orgs/acme/discussions/categories/announcements.atom'

      expect(value).toBe(expected)
    })

    it('should encode a space in a discussion category', () => {
      const value = github.feeds.getFeedUrl('discussion-category', {
        org: 'acme',
        category: 'show and tell',
      })
      const expected = 'https://github.com/orgs/acme/discussions/categories/show%20and%20tell.atom'

      expect(value).toBe(expected)
    })

    it('should build the commits feed of a branch', () => {
      const value = github.feeds.getFeedUrl('branch-commits', {
        owner: 'acme',
        repo: 'app',
        branch: 'main',
      })
      const expected = 'https://github.com/acme/app/commits/main.atom'

      expect(value).toBe(expected)
    })

    it('should encode a hash in a branch name', () => {
      const value = github.feeds.getFeedUrl('branch-commits', {
        owner: 'acme',
        repo: 'app',
        branch: 'fix#12',
      })
      const expected = 'https://github.com/acme/app/commits/fix%2312.atom'

      expect(value).toBe(expected)
    })

    it('should build the history feed of a nested file', () => {
      const value = github.feeds.getFeedUrl('file-history', {
        owner: 'acme',
        repo: 'app',
        branch: 'main',
        path: 'src/index.ts',
      })
      const expected = 'https://github.com/acme/app/commits/main/src/index.ts.atom'

      expect(value).toBe(expected)
    })

    it('should encode a space in a file path and keep its slashes', () => {
      const value = github.feeds.getFeedUrl('file-history', {
        owner: 'acme',
        repo: 'app',
        branch: 'main',
        path: 'docs/release notes.md',
      })
      const expected = 'https://github.com/acme/app/commits/main/docs/release%20notes.md.atom'

      expect(value).toBe(expected)
    })

    it('should write a percent-encoded repository name as given', () => {
      const value = github.feeds.getFeedUrl('releases', { owner: 'acme', repo: 'my%20repo' })
      const expected = 'https://github.com/acme/my%20repo/releases.atom'

      expect(value).toBe(expected)
    })

    it('should return undefined for a file history feed without a path', () => {
      const value = github.feeds.getFeedUrl('file-history', {
        owner: 'acme',
        repo: 'app',
        branch: 'main',
      })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a discussions feed without an owner or an organization', () => {
      const value = github.feeds.getFeedUrl('discussions', {})

      expect(value).toBeUndefined()
    })

    it('should return undefined for the activity feed of a dotted name', () => {
      const value = { owner: 'robots.txt' }

      expect(github.feeds.getFeedUrl('activity', value)).toBeUndefined()
    })

    it('should return undefined for a repository feed under the organizations route', () => {
      const value = {
        owner: 'orgs',
        repo: 'acme',
      }

      expect(github.feeds.getFeedUrl('releases', value)).toBeUndefined()
    })

    it('should return undefined for an activity feed without an owner', () => {
      const value = github.feeds.getFeedUrl('activity')

      expect(value).toBeUndefined()
    })
  })
})
