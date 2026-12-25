import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { gitea } from './gitea.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://codeberg.org/alice.atom', { key: 'gitea:activity', format: 'atom' }],
  ['https://codeberg.org/alice.rss', { key: 'gitea:activity', format: 'rss' }],
  ['https://gitea.com/alice/blog.atom', { key: 'gitea:activity', format: 'atom' }],
  ['https://gitea.com/alice/go-sdk.rss', { key: 'gitea:activity', format: 'rss' }],
  ['https://gitea.com/alice/blog/releases.atom', { key: 'gitea:releases', format: 'atom' }],
  ['https://codeberg.org/alice/project/releases.rss', { key: 'gitea:releases', format: 'rss' }],
  ['https://gitea.com/alice/blog/tags.atom', { key: 'gitea:tags', format: 'atom' }],
  ['https://codeberg.org/alice/project/tags.rss', { key: 'gitea:tags', format: 'rss' }],
  [
    'https://gitea.com/carol/tea/atom/branch/print-issue-label',
    { key: 'gitea:branch-commits', format: 'atom' },
  ],
  [
    'https://codeberg.org/alice/project/rss/branch/main',
    { key: 'gitea:branch-commits', format: 'rss' },
  ],
  [
    'https://gitea.com/carol/unidiff-comments/atom/branch/master/types/hunk.go',
    { key: 'gitea:file-history', format: 'atom' },
  ],
  [
    'https://gitea.com/carol/unidiff-comments/rss/branch/master/types/hunk.go',
    { key: 'gitea:file-history', format: 'rss' },
  ],
  [
    'https://gitea.com/bob/theme/atom/branch/master/i18n',
    { key: 'gitea:file-history', format: 'atom' },
  ],
  [
    'https://gitea.com/alice/docs/atom/branch/master/Research.zip%20%28Unzipped%20Files%29/Research',
    { key: 'gitea:file-history', format: 'atom' },
  ],
  [
    'https://codeberg.org/alice/project/atom/branch/v11.0/stable',
    { key: 'gitea:file-history', format: 'atom' },
  ],
  [
    'https://www.codeberg.org/alice/project/releases.atom',
    { key: 'gitea:releases', format: 'atom' },
  ],
  ['https://www.gitea.com/alice/project/releases.atom', { key: 'gitea:releases', format: 'atom' }],
]

const feedLeftAloneUrls = [
  'https://codeberg.org/alice.atom/',
  'https://gitea.com/alice/go-sdk.rss/',
  'https://codeberg.org/alice/project/releases.rss/',
  'https://gitea.com/alice/blog/tags.atom/',
  'https://gitea.com/carol/tea/atom/branch/print-issue-label/',
  'https://gitea.com/carol/unidiff-comments/atom/branch/master/types/hunk.go/',
]

describe('gitea', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(gitea, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://codeberg.org/alice'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a repo page', () => {
      const value = 'https://gitea.com/alice/blog'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a releases page', () => {
      const value = 'https://gitea.com/alice/blog/releases'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch page', () => {
      const value = 'https://codeberg.org/alice/project/src/branch/main'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch feed route without a branch', () => {
      const value = 'https://codeberg.org/alice/project/atom/branch'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed route of a tag', () => {
      const value = 'https://codeberg.org/alice/project/atom/tag/v1'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file named like a feed under a branch', () => {
      const value = 'https://codeberg.org/alice/project/src/branch/main/releases.atom'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a repo feed no row names', () => {
      const value = 'https://codeberg.org/alice/project/issues.atom'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a releases path with an extension no row names', () => {
      const value = 'https://codeberg.org/alice/project/releases.xml'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a releases feed', () => {
      const value = 'https://codeberg.org/alice/project/releases.atom/extra'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another subdomain of codeberg.org', () => {
      const value = 'https://docs.codeberg.org/alice.atom'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a self-hosted feed', () => {
      const value = 'https://git.example.org/owner/project/releases.atom'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch feed with its route in another letter case', () => {
      const value = 'https://gitea.com/carol/tea/Atom/Branch/print-issue-label'

      expect(gitea.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom activity feed of an owner', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
      }
      const expected = 'https://codeberg.org/alice.atom'

      expect(gitea.getFeedUrl('activity', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS activity feed of an owner', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
      }
      const expected = 'https://codeberg.org/alice.rss'

      expect(gitea.getFeedUrl('activity', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom activity feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project.atom'

      expect(gitea.getFeedUrl('activity', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS activity feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project.rss'

      expect(gitea.getFeedUrl('activity', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the activity feed under a base with an install path', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['gitea'],
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://example.org/gitea/alice/project.atom'

      expect(gitea.getFeedUrl('activity', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['gitea'],
        owner: 'alice',
      }
      const expected = 'http://example.org/gitea/alice.rss'

      expect(gitea.getFeedUrl('activity', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom releases feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project/releases.atom'

      expect(gitea.getFeedUrl('releases', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS releases feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project/releases.rss'

      expect(gitea.getFeedUrl('releases', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom tags feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project/tags.atom'

      expect(gitea.getFeedUrl('tags', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS tags feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project/tags.rss'

      expect(gitea.getFeedUrl('tags', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom commits feed of a branch', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
        branch: 'main',
      }
      const expected = 'https://codeberg.org/alice/project/atom/branch/main'

      expect(gitea.getFeedUrl('branch-commits', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS commits feed of a branch', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
        branch: 'main',
      }
      const expected = 'https://codeberg.org/alice/project/rss/branch/main'

      expect(gitea.getFeedUrl('branch-commits', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom history feed of a file', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
        path: 'main/README.md',
      }
      const expected = 'https://codeberg.org/alice/project/atom/branch/main/README.md'

      expect(gitea.getFeedUrl('file-history', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS history feed of a file', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
        path: 'main/README.md',
      }
      const expected = 'https://codeberg.org/alice/project/rss/branch/main/README.md'

      expect(gitea.getFeedUrl('file-history', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should encode a space in a file path and keep its slashes', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
        path: 'main/docs/user guide.md',
      }
      const expected = 'https://codeberg.org/alice/project/atom/branch/main/docs/user%20guide.md'

      expect(gitea.getFeedUrl('file-history', { values: value, format: 'atom' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom releases feed with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected: FeedEntry = {
        uri: 'https://codeberg.org/alice/project/releases.atom',
        hint: {
          key: 'gitea:releases',
          format: 'atom',
        },
      }

      expect(gitea.getFeedEntry('releases', { values: value, format: 'atom' })).toEqual(expected)
    })

    it('should return the RSS history feed of a file with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
        path: 'main/README.md',
      }
      const expected: FeedEntry = {
        uri: 'https://codeberg.org/alice/project/rss/branch/main/README.md',
        hint: {
          key: 'gitea:file-history',
          format: 'rss',
        },
      }

      expect(gitea.getFeedEntry('file-history', { values: value, format: 'rss' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the activity feed of an owner at the origin of a page', () => {
      const value = 'https://codeberg.org/alice/project'
      const params = { owner: 'alice' }
      const expected = 'https://codeberg.org/alice.atom'
      const pageFeeds = gitea.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the releases feed at the origin of a self-hosted page', () => {
      const value = 'https://git.example.org/alice/project'
      const params = {
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://git.example.org/alice/project/releases.rss'
      const pageFeeds = gitea.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the releases feed under a base passed for a page', () => {
      const value = 'https://example.org/gitea/alice/project'
      const params = {
        scheme: 'https',
        host: 'example.org',
        base: ['gitea'],
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://example.org/gitea/alice/project/releases.rss'
      const pageFeeds = gitea.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(gitea.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a releases feed with a trailing slash', () => {
      const value = 'https://codeberg.org/alice/project/releases.rss/'

      expect(gitea.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should keep an RSS feed, which is no alias of the Atom feed', () => {
      const value = 'https://codeberg.org/alice/project/releases.rss'

      expect(gitea.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a self-hosted feed', () => {
      const value = 'http://git.example.org/owner/project/releases.atom'

      expect(gitea.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
