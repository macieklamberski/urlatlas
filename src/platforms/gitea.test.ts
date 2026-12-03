import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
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

const pageCases: Array<PageCase> = [
  [
    'https://codeberg.org/forgejo',
    'user',
    { host: 'codeberg.org', owner: 'forgejo', scheme: 'https' },
  ],
  [
    'https://codeberg.org/forgejo/forgejo',
    'repo',
    { host: 'codeberg.org', owner: 'forgejo', repo: 'forgejo', scheme: 'https' },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/issues',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/main',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['main'],
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/forgejo/docs/README.md',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo', 'docs', 'README.md'],
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/commits/branch/forgejo',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo'],
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/commits/branch/forgejo/README.md',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo', 'README.md'],
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/v11.0/forgejo',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['v11.0', 'forgejo'],
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/tag/v11.0.0',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo.rss',
    'user',
    { host: 'codeberg.org', owner: 'forgejo', scheme: 'https' },
  ],
  [
    'https://codeberg.org/forgejo.atom',
    'user',
    { host: 'codeberg.org', owner: 'forgejo', scheme: 'https' },
  ],
  [
    'https://codeberg.org/forgejo.keys',
    'user',
    { host: 'codeberg.org', owner: 'forgejo', scheme: 'https' },
  ],
  [
    'https://codeberg.org/forgejo.gpg',
    'user',
    { host: 'codeberg.org', owner: 'forgejo', scheme: 'https' },
  ],
  [
    'https://codeberg.org/forgejo.png',
    'user',
    { host: 'codeberg.org', owner: 'forgejo', scheme: 'https' },
  ],
  [
    'https://codeberg.org/a.smith',
    'user',
    { host: 'codeberg.org', owner: 'a.smith', scheme: 'https' },
  ],
  [
    'https://codeberg.org/a.smith/notes',
    'repo',
    { host: 'codeberg.org', owner: 'a.smith', repo: 'notes', scheme: 'https' },
  ],
  [
    'https://www.codeberg.org/forgejo',
    'user',
    { host: 'www.codeberg.org', owner: 'forgejo', scheme: 'https' },
  ],
  ['https://gitea.com/gitea', 'user', { host: 'gitea.com', owner: 'gitea', scheme: 'https' }],
  [
    'https://www.gitea.com/gitea',
    'user',
    { host: 'www.gitea.com', owner: 'gitea', scheme: 'https' },
  ],
  [
    'https://gitea.com/gitea/go-sdk',
    'repo',
    { host: 'gitea.com', owner: 'gitea', repo: 'go-sdk', scheme: 'https' },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/forgejo',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo'],
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/forgejo/README.md',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo', 'README.md'],
      scheme: 'https',
    },
  ],
  [
    'https://www.codeberg.org/forgejo/forgejo/releases.atom',
    'repo',
    {
      host: 'www.codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      scheme: 'https',
    },
  ],
  [
    'https://gitea.com/carol/tea/atom/branch/print-issue-label/',
    'repo',
    {
      host: 'gitea.com',
      owner: 'carol',
      repo: 'tea',
      scheme: 'https',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://codeberg.org/forgejo/forgejo/Src/Branch/main',
    'repo',
    {
      host: 'codeberg.org',
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['main'],
      scheme: 'https',
    },
  ],
  [
    'https://codeberg.org/forgejo.RSS',
    'user',
    { host: 'codeberg.org', owner: 'forgejo', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://git.example.org/owner/project',
  'https://codeberg.org/',
  'https://codeberg.org',
  'https://codeberg.org/.rss',
  'https://example.org/gitea/owner/project',
  'https://example.org/gitea',
  'https://example.org/gitea/owner',
  'https://example.org/gitea/',
  'https://example.org/gitea2/owner',
  'https://example.org/user/repo',
  'https://example.com/owner',
  'not-a-url',
]

const rootPageCases: Array<PageCase> = [
  [
    'https://codeberg.org/forgejo',
    'user',
    { owner: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/forgejo/forgejo',
    'repo',
    { owner: 'forgejo', repo: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/issues',
    'repo',
    { owner: 'forgejo', repo: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/main',
    'repo',
    {
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['main'],
      scheme: 'https',
      host: 'codeberg.org',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/forgejo/docs/README.md',
    'repo',
    {
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo', 'docs', 'README.md'],
      scheme: 'https',
      host: 'codeberg.org',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/commits/branch/forgejo',
    'repo',
    {
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo'],
      scheme: 'https',
      host: 'codeberg.org',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/commits/branch/forgejo/README.md',
    'repo',
    {
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo', 'README.md'],
      scheme: 'https',
      host: 'codeberg.org',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/v11.0/forgejo',
    'repo',
    {
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['v11.0', 'forgejo'],
      scheme: 'https',
      host: 'codeberg.org',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/tag/v11.0.0',
    'repo',
    { owner: 'forgejo', repo: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://git.example.org/owner/project',
    'repo',
    { owner: 'owner', repo: 'project', scheme: 'https', host: 'git.example.org' },
  ],
  [
    'https://codeberg.org/forgejo.rss',
    'user',
    { owner: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/forgejo.atom',
    'user',
    { owner: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/forgejo.keys',
    'user',
    { owner: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/forgejo.gpg',
    'user',
    { owner: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/forgejo.png',
    'user',
    { owner: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/a.smith',
    'user',
    { owner: 'a.smith', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://codeberg.org/a.smith/notes',
    'repo',
    { owner: 'a.smith', repo: 'notes', scheme: 'https', host: 'codeberg.org' },
  ],
  [
    'https://example.org/gitea/owner/project',
    'repo',
    { owner: 'gitea', repo: 'owner', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/gitea', 'user', { owner: 'gitea', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/gitea/owner',
    'repo',
    { owner: 'gitea', repo: 'owner', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/gitea2/owner',
    'repo',
    { owner: 'gitea2', repo: 'owner', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://www.codeberg.org/forgejo',
    'user',
    { owner: 'forgejo', scheme: 'https', host: 'www.codeberg.org' },
  ],
  ['https://gitea.com/gitea', 'user', { owner: 'gitea', scheme: 'https', host: 'gitea.com' }],
  [
    'https://www.gitea.com/gitea',
    'user',
    { owner: 'gitea', scheme: 'https', host: 'www.gitea.com' },
  ],
  [
    'https://example.org/user/repo',
    'repo',
    { owner: 'user', repo: 'repo', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.com/owner', 'user', { owner: 'owner', scheme: 'https', host: 'example.com' }],
  [
    'https://gitea.com/gitea/go-sdk',
    'repo',
    { owner: 'gitea', repo: 'go-sdk', scheme: 'https', host: 'gitea.com' },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/forgejo',
    'repo',
    {
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo'],
      scheme: 'https',
      host: 'codeberg.org',
    },
  ],
  [
    'https://codeberg.org/forgejo/forgejo/src/branch/forgejo/README.md',
    'repo',
    {
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['forgejo', 'README.md'],
      scheme: 'https',
      host: 'codeberg.org',
    },
  ],
  [
    'https://www.codeberg.org/forgejo/forgejo/releases.atom',
    'repo',
    { owner: 'forgejo', repo: 'forgejo', scheme: 'https', host: 'www.codeberg.org' },
  ],
  [
    'https://gitea.com/carol/tea/atom/branch/print-issue-label/',
    'repo',
    {
      owner: 'carol',
      repo: 'tea',
      scheme: 'https',
      host: 'gitea.com',
    },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://codeberg.org/forgejo/forgejo/Src/Branch/main',
    'repo',
    {
      owner: 'forgejo',
      repo: 'forgejo',
      branchPath: ['main'],
      scheme: 'https',
      host: 'codeberg.org',
    },
  ],
  [
    'https://codeberg.org/forgejo.RSS',
    'user',
    { owner: 'forgejo', scheme: 'https', host: 'codeberg.org' },
  ],
  ['https://example.org/gitea/', 'user', { owner: 'gitea', scheme: 'https', host: 'example.org' }],
]

describe('gitea', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = gitea.feeds.readUrl(value)

      expect(gitea.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://codeberg.org/alice'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a repo page', () => {
      const value = 'https://gitea.com/alice/blog'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a releases page', () => {
      const value = 'https://gitea.com/alice/blog/releases'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch page', () => {
      const value = 'https://codeberg.org/alice/project/src/branch/main'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch feed route without a branch', () => {
      const value = 'https://codeberg.org/alice/project/atom/branch'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed route of a tag', () => {
      const value = 'https://codeberg.org/alice/project/atom/tag/v1'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file named like a feed under a branch', () => {
      const value = 'https://codeberg.org/alice/project/src/branch/main/releases.atom'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a repo feed no row names', () => {
      const value = 'https://codeberg.org/alice/project/issues.atom'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a releases path with an extension no row names', () => {
      const value = 'https://codeberg.org/alice/project/releases.xml'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a releases feed', () => {
      const value = 'https://codeberg.org/alice/project/releases.atom/extra'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another subdomain of codeberg.org', () => {
      const value = 'https://docs.codeberg.org/alice.atom'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a self-hosted feed', () => {
      const value = 'https://git.example.org/owner/project/releases.atom'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch feed with its route in another letter case', () => {
      const value = 'https://gitea.com/carol/tea/Atom/Branch/print-issue-label'

      expect(gitea.feeds.getFeedHint(value)).toBeUndefined()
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

      expect(gitea.feeds.getFeedUrl('activity', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS activity feed of an owner', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
      }
      const expected = 'https://codeberg.org/alice.rss'

      expect(gitea.feeds.getFeedUrl('activity', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom activity feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project.atom'

      expect(gitea.feeds.getFeedUrl('activity', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS activity feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project.rss'

      expect(gitea.feeds.getFeedUrl('activity', { values: value, format: 'rss' })).toBe(expected)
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

      expect(gitea.feeds.getFeedUrl('activity', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['gitea'],
        owner: 'alice',
      }
      const expected = 'http://example.org/gitea/alice.rss'

      expect(gitea.feeds.getFeedUrl('activity', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the activity feed without an owner', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        repo: 'project',
      }

      expect(gitea.feeds.getFeedUrl('activity', { values: value, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for the activity feed without a host', () => {
      const value = { owner: 'alice' }

      expect(gitea.feeds.getFeedUrl('activity', { values: value, format: 'atom' })).toBeUndefined()
    })

    it('should build the Atom releases feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project/releases.atom'

      expect(gitea.feeds.getFeedUrl('releases', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS releases feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project/releases.rss'

      expect(gitea.feeds.getFeedUrl('releases', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the releases feed without a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
      }

      expect(gitea.feeds.getFeedUrl('releases', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should build the Atom tags feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project/tags.atom'

      expect(gitea.feeds.getFeedUrl('tags', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS tags feed of a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://codeberg.org/alice/project/tags.rss'

      expect(gitea.feeds.getFeedUrl('tags', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the tags feed without a repo', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
      }

      expect(gitea.feeds.getFeedUrl('tags', { values: value, format: 'atom' })).toBeUndefined()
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

      expect(gitea.feeds.getFeedUrl('branch-commits', { values: value, format: 'atom' })).toBe(
        expected,
      )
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

      expect(gitea.feeds.getFeedUrl('branch-commits', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should encode a space and a hash in a branch name', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
        branch: 'fix #12',
      }
      const expected = 'https://codeberg.org/alice/project/atom/branch/fix%20%2312'

      expect(gitea.feeds.getFeedUrl('branch-commits', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should return undefined for the branch commits feed without a branch', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const feedUrl = gitea.feeds.getFeedUrl('branch-commits', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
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

      expect(gitea.feeds.getFeedUrl('file-history', { values: value, format: 'atom' })).toBe(
        expected,
      )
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

      expect(gitea.feeds.getFeedUrl('file-history', { values: value, format: 'rss' })).toBe(
        expected,
      )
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

      expect(gitea.feeds.getFeedUrl('file-history', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should return undefined for the file history feed without a path', () => {
      const value = {
        scheme: 'https',
        host: 'codeberg.org',
        owner: 'alice',
        repo: 'project',
      }
      const feedUrl = gitea.feeds.getFeedUrl('file-history', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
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

      expect(gitea.feeds.getFeedEntry('releases', { values: value, format: 'atom' })).toEqual(
        expected,
      )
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

      expect(gitea.feeds.getFeedEntry('file-history', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the activity feed of an owner at the origin of a page', () => {
      const value = 'https://codeberg.org/alice/project'
      const params = { owner: 'alice' }
      const expected = 'https://codeberg.org/alice.atom'
      const pageFeeds = gitea.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the releases feed at the origin of a self-hosted page', () => {
      const value = 'https://git.example.org/alice/project'
      const params = {
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://git.example.org/alice/project/releases.rss'
      const pageFeeds = gitea.feeds.forSite(value)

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
      const pageFeeds = gitea.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [gitea])).toBeUndefined()
    })

    it('should keep an activity feed already on its main URL', () => {
      const value = 'https://codeberg.org/alice.atom'

      expect(getMainFeedUrl(value, [gitea])).toBe(value)
    })

    it('should return undefined for a releases feed with a trailing slash', () => {
      const value = 'https://codeberg.org/alice/project/releases.rss/'

      expect(getMainFeedUrl(value, [gitea])).toBeUndefined()
    })

    it('should keep an RSS feed, which is no alias of the Atom feed', () => {
      const value = 'https://codeberg.org/alice/project/releases.rss'

      expect(getMainFeedUrl(value, [gitea])).toBe(value)
    })

    it('should return undefined for a self-hosted feed', () => {
      const value = 'http://git.example.org/owner/project/releases.atom'

      expect(getMainFeedUrl(value, [gitea])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://codeberg.org/forgejo.RSS'
      const page = gitea.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = gitea.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(gitea.pages.readUrl(value)).toBeUndefined()
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = gitea.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = gitea.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })

      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = gitea.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })

  describe('favicons', () => {
    it('should build the avatar of an owner on its instance', () => {
      const value = { owner: 'forgejo' }
      const expected = 'https://codeberg.org/user/avatar/forgejo/512'
      const site = gitea.favicons.forSite('https://codeberg.org/forgejo')

      expect(site?.getFaviconUrl('icon', { values: value })).toBe(expected)
    })

    it('should build the avatar of an owner on an instance in a folder', () => {
      const value = {
        owner: 'alice',
        base: ['gitea'],
      }
      const expected = 'https://example.org/gitea/user/avatar/alice/512'
      const site = gitea.favicons.forSite('https://example.org/gitea/alice')

      expect(site?.getFaviconUrl('icon', { values: value })).toBe(expected)
    })

    it('should read an avatar on a listed host', () => {
      const value = 'https://gitea.com/user/avatar/gitea/512'
      const expected = 'icon'
      const key = gitea.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })
  })
})
