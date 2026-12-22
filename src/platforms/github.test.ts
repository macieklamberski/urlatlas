import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import {
  expectFeedHint,
  expectMainFeedUrl,
  expectMainUrl,
  expectRead,
  expectSchemeRead,
} from './cases.js'
import { github } from './github.js'

const feedClaimCases: Array<FeedClaimCase> = [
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

const pageCases: Array<PageCase> = [
  ['https://github.com/microsoft', 'user', { owner: 'microsoft' }],
  ['https://github.com/my-org', 'user', { owner: 'my-org' }],
  ['https://github.com/Octocat', 'user', { owner: 'Octocat' }],
  ['https://github.com/octocat.atom', 'user', { owner: 'octocat' }],
  ['https://github.com/octocat.png', 'user', { owner: 'octocat' }],
  ['https://github.com/orgs/someorg', 'user', { owner: 'someorg' }],
  ['https://github.com/orgs', 'user', { owner: 'orgs' }],
  ['https://github.com/octocat/Hello-World', 'repo', { owner: 'octocat', repo: 'Hello-World' }],
  [
    'https://github.com/octocat/Hello-World/tree/main/src',
    'repo',
    { owner: 'octocat', repo: 'Hello-World' },
  ],
  ['https://github.com/owner/my%20repo', 'repo', { owner: 'owner', repo: 'my repo' }],
  ['https://github.com/owner/Wiki', 'repo', { owner: 'owner', repo: 'Wiki' }],
  ['https://github.com/acme/app/discussions', 'repo-discussions', { owner: 'acme', repo: 'app' }],
  [
    'https://github.com/acme/app/discussions/categories/q-a',
    'repo-discussions',
    { owner: 'acme', repo: 'app', category: 'q-a' },
  ],
  ['https://github.com/acme/app/tree/dev', 'repo', { owner: 'acme', repo: 'app', branch: 'dev' }],
  [
    'https://github.com/acme/app/commits/dev',
    'repo',
    { owner: 'acme', repo: 'app', branch: 'dev' },
  ],
  [
    'https://github.com/acme/app/blob/main/src/index.ts',
    'repo',
    { owner: 'acme', repo: 'app', branch: 'main', path: ['src', 'index.ts'] },
  ],
  ['https://github.com/orgs/acme/discussions', 'discussions', { org: 'acme' }],
  ['https://github.com/orgs/Acme/discussions', 'discussions', { org: 'Acme' }],
  [
    'https://github.com/orgs/acme/discussions/categories/announcements',
    'discussions',
    { org: 'acme', category: 'announcements' },
  ],
  ['https://github.com/octocat/Discussions', 'repo', { owner: 'octocat', repo: 'Discussions' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.github.com/octocat', 'user', { owner: 'octocat' }],
  ['https://github.com/acme/app/Wiki/Home', 'repo-wiki', { owner: 'acme', repo: 'app' }],
  ['https://github.com/acme/app/Discussions', 'repo-discussions', { owner: 'acme', repo: 'app' }],
  [
    'https://github.com/acme/app/commits/main/src/',
    'repo',
    { owner: 'acme', repo: 'app', branch: 'main', path: ['src'] },
  ],
  ['https://github.com/Orgs/acme/discussions', 'discussions', { org: 'acme' }],
  ['https://github.com/orgs/acme/Discussions', 'discussions', { org: 'acme' }],
]

const refusedPageValues: Array<string> = [
  'https://github.com/robots.txt',
  'https://github.com/octo.cat/hello-world',
  'https://github.com',
  'https://example.com/owner/repo',
]

const feedPageCases: Array<PageCase> = [
  ['https://github.com/alice.atom', 'user', { owner: 'alice', scheme: 'https' }],
  ['https://github.com/alice.private.atom', 'user', { owner: 'alice', scheme: 'https' }],
  [
    'https://github.com/alice.private.atom?token=ABC12345',
    'user',
    {
      owner: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://github.com/orgs/example/discussions/categories/help.atom',
    'discussions',
    {
      org: 'example',
      category: 'help',
      scheme: 'https',
    },
  ],
  [
    'https://github.com/orgs/example/discussions.atom',
    'discussions',
    { org: 'example', scheme: 'https' },
  ],
  [
    'https://github.com/alice/project/discussions/categories/help.atom',
    'repo-discussions',
    {
      owner: 'alice',
      repo: 'project',
      category: 'help',
      scheme: 'https',
    },
  ],
  [
    'https://github.com/alice/project/discussions.atom',
    'repo-discussions',
    {
      owner: 'alice',
      repo: 'project',
      scheme: 'https',
    },
  ],
  [
    'https://github.com/alice/project/wiki.atom',
    'repo-wiki',
    {
      owner: 'alice',
      repo: 'project',
      scheme: 'https',
    },
  ],
  [
    'https://github.com/alice/project/commits/main.atom',
    'repo',
    {
      owner: 'alice',
      repo: 'project',
      branch: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://github.com/alice/project/commits/main/src/index.ts.atom',
    'repo',
    {
      owner: 'alice',
      repo: 'project',
      branch: 'main',
      path: ['src', 'index.ts'],
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://github.com/alice.atom', 'https://github.com/alice'],
  ['https://github.com/alice.private.atom', 'https://github.com/alice'],
  ['https://github.com/alice.private.atom?token=ABC12345', 'https://github.com/alice'],
  [
    'https://github.com/orgs/example/discussions/categories/help.atom',
    'https://github.com/orgs/example/discussions/categories/help',
  ],
  [
    'https://github.com/orgs/example/discussions.atom',
    'https://github.com/orgs/example/discussions',
  ],
  [
    'https://github.com/alice/project/discussions/categories/help.atom',
    'https://github.com/alice/project/discussions/categories/help',
  ],
  [
    'https://github.com/alice/project/discussions.atom',
    'https://github.com/alice/project/discussions',
  ],
  ['https://github.com/alice/project/wiki.atom', 'https://github.com/alice/project/wiki'],
  [
    'https://github.com/alice/project/commits/main.atom',
    'https://github.com/alice/project/tree/main',
  ],
  [
    'https://github.com/alice/project/commits/main/src/index.ts.atom',
    'https://github.com/alice/project/blob/main/src/index.ts',
  ],
  ['https://github.com/alice.atom?token=ABC12345', 'https://github.com/alice'],
  [
    'https://github.com/alice/project/commits/main.atom?token=ABC12345',
    'https://github.com/alice/project/tree/main',
  ],
]

describe('github', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(github, [value, expected], false)
    })

    it.each(feedRefusedValues)('should return undefined for %s', (value) => {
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

    it('should return undefined for a discussions feed with its path in another letter case', () => {
      const value = 'https://github.com/Orgs/acme/Discussions.atom'

      expect(github.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(github, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [github])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(github, [value, expected], false)
    })

    it('should keep a feed already on github.com over https', () => {
      const value = 'https://github.com/acme/app/releases.atom'

      expect(getMainFeedUrl(value, [github])).toBe(value)
    })

    it('should return undefined for a repository page', () => {
      const value = 'http://www.github.com/acme/app'

      expect(getMainFeedUrl(value, [github])).toBeUndefined()
    })

    it('should return undefined for a dotted name in place of the owner', () => {
      const value = 'http://www.github.com/robots.txt.atom'

      expect(getMainFeedUrl(value, [github])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(github, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the activity feed of an owner', () => {
      const value = github.feeds.getFeedUrl('activity', { values: { owner: 'alice' } })
      const expected = 'https://github.com/alice.atom'

      expect(value).toBe(expected)
    })

    it('should build the private activity feed with its token', () => {
      const value = github.feeds.getFeedUrl('private-activity', {
        values: {
          owner: 'alice',
          token: 'ABC12345',
        },
      })
      const expected = 'https://github.com/alice.private.atom?token=ABC12345'

      expect(value).toBe(expected)
    })

    it('should build the private activity feed without a token', () => {
      const value = github.feeds.getFeedUrl('private-activity', { values: { owner: 'alice' } })
      const expected = 'https://github.com/alice.private.atom'

      expect(value).toBe(expected)
    })

    it('should build the releases feed of a repository', () => {
      const value = github.feeds.getFeedUrl('releases', { values: { owner: 'acme', repo: 'app' } })
      const expected = 'https://github.com/acme/app/releases.atom'

      expect(value).toBe(expected)
    })

    it('should build the commits feed of a repository', () => {
      const value = github.feeds.getFeedUrl('commits', { values: { owner: 'acme', repo: 'app' } })
      const expected = 'https://github.com/acme/app/commits.atom'

      expect(value).toBe(expected)
    })

    it('should build the tags feed of a repository', () => {
      const value = github.feeds.getFeedUrl('tags', { values: { owner: 'acme', repo: 'app' } })
      const expected = 'https://github.com/acme/app/tags.atom'

      expect(value).toBe(expected)
    })

    it('should build the wiki feed of a repository', () => {
      const value = github.feeds.getFeedUrl('wiki', { values: { owner: 'acme', repo: 'app' } })
      const expected = 'https://github.com/acme/app/wiki.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussions feed of a repository', () => {
      const value = github.feeds.getFeedUrl('discussions', {
        values: { owner: 'acme', repo: 'app' },
      })
      const expected = 'https://github.com/acme/app/discussions.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussions feed of an organization', () => {
      const value = github.feeds.getFeedUrl('discussions', { values: { org: 'acme' } })
      const expected = 'https://github.com/orgs/acme/discussions.atom'

      expect(value).toBe(expected)
    })

    it('should build the discussion category feed of a repository', () => {
      const value = github.feeds.getFeedUrl('discussion-category', {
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
      const value = github.feeds.getFeedUrl('discussion-category', {
        values: {
          org: 'acme',
          category: 'announcements',
        },
      })
      const expected = 'https://github.com/orgs/acme/discussions/categories/announcements.atom'

      expect(value).toBe(expected)
    })

    it('should build the commits feed of a branch', () => {
      const value = github.feeds.getFeedUrl('branch-commits', {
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
      const value = github.feeds.getFeedUrl('file-history', {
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
      const value = github.feeds.getFeedUrl('file-history', {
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

      expect(github.feeds.getFeedUrl('activity', { values: value })).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should build the page of a user, not its feed', () => {
      const values = {
        owner: 'alice',
        scheme: 'https',
      }
      const expected = 'https://github.com/alice'

      expect(github.pages.buildUrl('user', values)).toBe(expected)
    })

    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(github.pages, [value, key, params], false)
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(github.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(github.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(github.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://github.com/Orgs/someorg'
      const page = github.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(github.pages, [value, key, params], true)
      })
    })
  })
})
