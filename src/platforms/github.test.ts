import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
  ['http://github.com/alice.atom', 'https://github.com/alice.atom'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.github.com/alice.atom', 'https://github.com/alice.atom'],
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
  'not-a-url',
]

describe('github', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = github.feeds.readUrl(value)

      expect(github.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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
        expect(github.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [github])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = github.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [github])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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
        expect(getMainFeedUrl(value, [github])).toBe(expected)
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

    it('should encode a space in a discussion category', () => {
      const value = github.feeds.getFeedUrl('discussion-category', {
        values: {
          org: 'acme',
          category: 'show and tell',
        },
      })
      const expected = 'https://github.com/orgs/acme/discussions/categories/show%20and%20tell.atom'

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

    it('should encode a hash in a branch name', () => {
      const value = github.feeds.getFeedUrl('branch-commits', {
        values: {
          owner: 'acme',
          repo: 'app',
          branch: 'fix#12',
        },
      })
      const expected = 'https://github.com/acme/app/commits/fix%2312.atom'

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

    it('should write a percent-encoded repository name as given', () => {
      const value = github.feeds.getFeedUrl('releases', {
        values: { owner: 'acme', repo: 'my%20repo' },
      })
      const expected = 'https://github.com/acme/my%20repo/releases.atom'

      expect(value).toBe(expected)
    })

    it('should return undefined for a file history feed without a path', () => {
      const value = github.feeds.getFeedUrl('file-history', {
        values: {
          owner: 'acme',
          repo: 'app',
          branch: 'main',
        },
      })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a discussions feed without an owner or an organization', () => {
      const value = github.feeds.getFeedUrl('discussions')

      expect(value).toBeUndefined()
    })

    it('should return undefined for the activity feed of a dotted name', () => {
      const value = { owner: 'robots.txt' }

      expect(github.feeds.getFeedUrl('activity', { values: value })).toBeUndefined()
    })

    it('should return undefined for an activity feed without an owner', () => {
      const value = github.feeds.getFeedUrl('activity')

      expect(value).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = github.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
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
        const page: UrlMatch<string, UrlRow> | undefined = github.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should build the avatar of an owner', () => {
      const value = { owner: 'octocat' }
      const expected = 'https://github.com/octocat.png'

      expect(github.favicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })

    it('should build the avatar of an organization', () => {
      const value = { org: 'acme' }
      const expected = 'https://github.com/acme.png'

      expect(github.favicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })
  })
})
