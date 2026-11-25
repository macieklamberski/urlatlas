import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { gitlab } from './gitlab.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://gitlab.com/alice.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alice.atom/', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alice/project.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alice/project.atom/', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alicegroup/software/alice-sdk.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/dave/dave.net.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alicegroup/project/tree.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/dashboard/projects.atom', { key: 'gitlab:dashboard' }],
  ['https://gitlab.com/dashboard/projects.atom?feed_token=glft-12345', { key: 'gitlab:dashboard' }],
  [
    'https://gitlab.com/dashboard/issues.atom?feed_token=glft-12345',
    { key: 'gitlab:dashboard-issues' },
  ],
  [
    'https://gitlab.com/dashboard/merge_requests.atom?feed_token=glft-12345',
    { key: 'gitlab:dashboard-merge-requests' },
  ],
  ['https://gitlab.com/alice/project/-/releases.atom', { key: 'gitlab:releases' }],
  ['https://gitlab.com/alice/project/-/releases.atom/', { key: 'gitlab:releases' }],
  ['https://www.gitlab.com/alice/project/-/releases.atom', { key: 'gitlab:releases' }],
  ['https://gitlab.com/alicegroup/software/alice-sdk/-/releases.atom', { key: 'gitlab:releases' }],
  ['https://gitlab.com/alice/project/-/tags?format=atom', { key: 'gitlab:tags' }],
  ['https://gitlab.com/alice/project/-/tags/?format=atom', { key: 'gitlab:tags' }],
  ['https://gitlab.com/alice/project/-/tags?format=Atom', { key: 'gitlab:tags' }],
  ['https://gitlab.com/alice/project/-/issues.atom', { key: 'gitlab:issues' }],
  ['https://gitlab.com/alice/project/-/Issues.atom', { key: 'gitlab:issues' }],
  ['https://gitlab.com/alice/project/-/merge_requests.atom', { key: 'gitlab:merge-requests' }],
  [
    'https://gitlab.com/alice/project/-/commits/master?format=atom',
    { key: 'gitlab:branch-commits' },
  ],
  [
    'https://gitlab.com/alice/project/-/commits/master/?format=atom',
    { key: 'gitlab:branch-commits' },
  ],
  ['https://gitlab.com/alice/project/-/commits/master.atom', { key: 'gitlab:branch-commits' }],
  [
    'https://gitlab.com/alice/project/-/commits/0d0335898d117bec60f5a31a207ecceb53beeef6?format=atom',
    { key: 'gitlab:branch-commits' },
  ],
  [
    'https://gitlab.com/alice/project/-/commits/master/LICENSE?format=atom',
    { key: 'gitlab:branch-commits' },
  ],
  [
    'https://gitlab.com/alice/project/-/commits/master/docs/guide/index.md?format=atom',
    { key: 'gitlab:branch-commits' },
  ],
  [
    'https://gitlab.com/alice/project/-/commits/feature/x?format=atom',
    { key: 'gitlab:branch-commits' },
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://gitlab.com/gitlab-org',
    'namespace',
    { host: 'gitlab.com', namespace: 'gitlab-org', scheme: 'https' },
  ],
  [
    'https://gitlab.com/groups/somegroup',
    'group',
    { host: 'gitlab.com', group: ['somegroup'], scheme: 'https' },
  ],
  [
    'https://gitlab.com/groups/somegroup/subgroup',
    'group',
    { host: 'gitlab.com', group: ['somegroup', 'subgroup'], scheme: 'https' },
  ],
  [
    'https://gitlab.com/groups/somegroup/subgroup/-/issues',
    'group',
    {
      host: 'gitlab.com',
      group: ['somegroup', 'subgroup'],
      feature: ['issues'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/users/someone',
    'user',
    { host: 'gitlab.com', user: 'someone', scheme: 'https' },
  ],
  [
    'https://gitlab.com/john.doe',
    'namespace',
    { host: 'gitlab.com', namespace: 'john.doe', scheme: 'https' },
  ],
  [
    'https://gitlab.com/alice.atom',
    'namespace',
    { host: 'gitlab.com', namespace: 'alice', scheme: 'https' },
  ],
  [
    'https://gitlab.com/alice.ATOM',
    'namespace',
    { host: 'gitlab.com', namespace: 'alice', scheme: 'https' },
  ],
  [
    'https://gitlab.com/john.doe.atom',
    'namespace',
    { host: 'gitlab.com', namespace: 'john.doe', scheme: 'https' },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab',
    'project',
    { host: 'gitlab.com', project: ['gitlab-org', 'gitlab'], scheme: 'https' },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/issues',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'gitlab'],
      feature: ['issues'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep/-/issues',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      feature: ['issues'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/commits/master',
    'branch',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'gitlab'],
      branch: 'master',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/tree/main',
    'branch',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'gitlab'],
      branch: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/Tree/main',
    'branch',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'gitlab'],
      branch: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep/-/commits/main',
    'branch',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      branch: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep/tree/main',
    'branch',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      branch: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep/Tree/main',
    'branch',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      branch: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/group/tree',
    'project',
    { host: 'gitlab.com', project: ['group', 'tree'], scheme: 'https' },
  ],
  [
    'https://about.gitlab.com/blog/2024/05/01/some-post/',
    'platform',
    { label: 'about', domain: 'gitlab.com', scheme: 'https' },
  ],
  [
    'https://gitlab.com/0xa.atom',
    'namespace',
    { host: 'gitlab.com', namespace: '0xa', scheme: 'https' },
  ],
  [
    'https://gitlab.com/bobgroup/bobapp/-/tags/?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['bobgroup', 'bobapp'],
      feature: ['tags'],
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://gitlab.com',
  'https://gitlab.example.com/team',
  'https://gitlab.com/-/profile',
  'https://gitlab.com/',
  'https://gitlabtips.example.org/guides/ci-cache',
  'https://gitlab.example.com/user/repo',
  'https://gitlab.example.com/user/repo/-/issues',
  'https://gitlab.example.com/group',
  'https://example.com/group',
  'https://example.com/group/project',
  'http://gitlab.example.com:8080/team',
  'not-a-url',
]

const rootPageCases: Array<PageCase> = [
  [
    'https://gitlab.com/gitlab-org',
    'namespace',
    { namespace: 'gitlab-org', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/groups/somegroup',
    'group',
    { group: ['somegroup'], scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/groups/somegroup/subgroup',
    'group',
    { group: ['somegroup', 'subgroup'], scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/groups/somegroup/subgroup/-/issues',
    'group',
    { group: ['somegroup', 'subgroup'], feature: ['issues'], scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/users/someone',
    'user',
    { user: 'someone', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/john.doe',
    'namespace',
    { namespace: 'john.doe', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/alice.atom',
    'namespace',
    { namespace: 'alice', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/alice.ATOM',
    'namespace',
    { namespace: 'alice', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/john.doe.atom',
    'namespace',
    { namespace: 'john.doe', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab',
    'project',
    { project: ['gitlab-org', 'gitlab'], scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/issues',
    'project',
    { project: ['gitlab-org', 'gitlab'], feature: ['issues'], scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep',
    'project',
    {
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      scheme: 'https',
      host: 'gitlab.com',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep/-/issues',
    'project',
    {
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      feature: ['issues'],
      scheme: 'https',
      host: 'gitlab.com',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/commits/master',
    'branch',
    { project: ['gitlab-org', 'gitlab'], branch: 'master', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/tree/main',
    'branch',
    { project: ['gitlab-org', 'gitlab'], branch: 'main', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/Tree/main',
    'branch',
    { project: ['gitlab-org', 'gitlab'], branch: 'main', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep/-/commits/main',
    'branch',
    {
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      branch: 'main',
      scheme: 'https',
      host: 'gitlab.com',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep/tree/main',
    'branch',
    {
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      branch: 'main',
      scheme: 'https',
      host: 'gitlab.com',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/security-products/analyzers/semgrep/Tree/main',
    'branch',
    {
      project: ['gitlab-org', 'security-products', 'analyzers', 'semgrep'],
      branch: 'main',
      scheme: 'https',
      host: 'gitlab.com',
    },
  ],
  [
    'https://gitlab.com/group/tree',
    'project',
    { project: ['group', 'tree'], scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://about.gitlab.com/blog/2024/05/01/some-post/',
    'project',
    {
      project: ['blog', '2024', '05', '01', 'some-post'],
      scheme: 'https',
      host: 'about.gitlab.com',
    },
  ],
  [
    'https://gitlab.com/0xa.atom',
    'namespace',
    { namespace: '0xa', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/bobgroup/bobapp/-/tags/?format=atom',
    'project',
    { project: ['bobgroup', 'bobapp'], feature: ['tags'], scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.example.com/team',
    'namespace',
    { namespace: 'team', scheme: 'https', host: 'gitlab.example.com' },
  ],
  [
    'https://gitlabtips.example.org/guides/ci-cache',
    'project',
    { project: ['guides', 'ci-cache'], scheme: 'https', host: 'gitlabtips.example.org' },
  ],
  [
    'https://gitlab.example.com/user/repo',
    'project',
    { project: ['user', 'repo'], scheme: 'https', host: 'gitlab.example.com' },
  ],
  [
    'https://gitlab.example.com/user/repo/-/issues',
    'project',
    { project: ['user', 'repo'], feature: ['issues'], scheme: 'https', host: 'gitlab.example.com' },
  ],
  [
    'https://gitlab.example.com/group',
    'namespace',
    { namespace: 'group', scheme: 'https', host: 'gitlab.example.com' },
  ],
  [
    'https://example.com/group',
    'namespace',
    { namespace: 'group', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/group/project',
    'project',
    { project: ['group', 'project'], scheme: 'https', host: 'example.com' },
  ],
  [
    'http://gitlab.example.com:8080/team',
    'namespace',
    { namespace: 'team', scheme: 'http', host: 'gitlab.example.com:8080' },
  ],
]

describe('gitlab', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(gitlab.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a namespace page', () => {
      const value = 'https://gitlab.com/alice'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project page', () => {
      const value = 'https://gitlab.com/alice/project'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tags page', () => {
      const value = 'https://gitlab.com/alice/project/-/tags'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tags page in a format that is not atom', () => {
      const value = 'https://gitlab.com/alice/project/-/tags?format=rss'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an issues page', () => {
      const value = 'https://gitlab.com/alice/project/-/issues'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch commits page', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a subdomain of gitlab.com', () => {
      const value = 'https://about.gitlab.com/alice.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a self-hosted instance', () => {
      const value = 'https://gitlab.example.com/team/project/-/releases.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an activity feed path under /groups', () => {
      const value = 'https://gitlab.com/groups/alicegroup.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an activity feed path under /users', () => {
      const value = 'https://gitlab.com/users/alice.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a dashboard feed no row lists', () => {
      const value = 'https://gitlab.com/dashboard/todos.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a route after the separator that no row lists', () => {
      const value = 'https://gitlab.com/alice/project/-/pipelines.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a legacy commits path without the separator', () => {
      const value = 'https://gitlab.com/alice/project/commits/master.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project feed under a project of one segment', () => {
      const value = 'https://gitlab.com/alice/-/releases.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project feed under /groups', () => {
      const value = 'https://gitlab.com/groups/alicegroup/-/issues.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the branch commits hint for a file under a folder named as a route', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master/groups/index.md?format=atom'
      const expected: FeedHint = { key: 'gitlab:branch-commits' }

      expect(gitlab.feeds.getFeedHint(value)).toEqual(expected)
    })
  })

  describe('getFeedUrl', () => {
    it('should build the activity feed of a namespace', () => {
      const value = 'https://gitlab.com/alice'
      const params = { path: 'alice' }
      const expected = 'https://gitlab.com/alice.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', params)).toBe(expected)
    })

    it('should build the activity feed of a project in a subgroup', () => {
      const value = 'https://gitlab.com/alicegroup/software/alice-sdk'
      const params = { path: 'alicegroup/software/alice-sdk' }
      const expected = 'https://gitlab.com/alicegroup/software/alice-sdk.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', params)).toBe(expected)
    })

    it('should return undefined for the activity feed without a path', () => {
      const value = 'https://gitlab.com/alice'
      const params = {}
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', params)).toBeUndefined()
    })

    it('should build the releases feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/releases.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', params)).toBe(expected)
    })

    it('should build the releases feed of a project in a subgroup', () => {
      const value = 'https://gitlab.com/alicegroup/software/alice-sdk'
      const params = { project: 'alicegroup/software/alice-sdk' }
      const expected = 'https://gitlab.com/alicegroup/software/alice-sdk/-/releases.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', params)).toBe(expected)
    })

    it('should build the tags feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/tags?format=atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tags', params)).toBe(expected)
    })

    it('should build the issues feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/issues.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('issues', params)).toBe(expected)
    })

    it('should build the merge requests feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/merge_requests.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('merge-requests', params)).toBe(expected)
    })

    it('should build the commits feed of a branch', () => {
      const value = 'https://gitlab.com/alice/project/-/tree/main'
      const params = {
        project: 'alice/project',
        branch: 'main',
      }
      const expected = 'https://gitlab.com/alice/project/-/commits/main?format=atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('branch-commits', params)).toBe(expected)
    })

    it('should encode a # in a branch', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = {
        project: 'alice/project',
        branch: 'release#1',
      }
      const expected = 'https://gitlab.com/alice/project/-/commits/release%231?format=atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('branch-commits', params)).toBe(expected)
    })

    it('should return undefined for the commits feed without a branch', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('branch-commits', params)).toBeUndefined()
    })

    it('should build a feed on the host of a self-hosted page', () => {
      const value = 'https://gitlab.example.com/team/project'
      const params = { project: 'team/project' }
      const expected = 'https://gitlab.example.com/team/project/-/releases.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', params)).toBe(expected)
    })

    it('should keep the scheme and the port of a self-hosted page served over http', () => {
      const value = 'http://gitlab.example.com:8080/team'
      const params = { path: 'team' }
      const expected = 'http://gitlab.example.com:8080/team.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', params)).toBe(expected)
    })

    it('should return undefined for a feed without the page of an instance', () => {
      const value = { project: 'alice/project' }

      expect(gitlab.feeds.getFeedUrl('releases', value)).toBeUndefined()
    })

    it('should return undefined for the activity feed of a path under /groups', () => {
      const value = 'https://gitlab.com/groups/alicegroup'
      const params = { path: 'groups/alicegroup' }
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', params)).toBeUndefined()
    })

    it('should return undefined for the releases feed of a project of one segment', () => {
      const value = 'https://gitlab.com/alice'
      const params = { project: 'alice' }
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', params)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the commits feed of a branch as a format query and as a suffix', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = {
        project: 'alice/project',
        branch: 'main',
      }
      const expected: FeedEntry = {
        uri: [
          'https://gitlab.com/alice/project/-/commits/main?format=atom',
          'https://gitlab.com/alice/project/-/commits/main.atom',
        ],
        hint: { key: 'gitlab:branch-commits' },
      }
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('branch-commits', params)).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should return undefined for a page that is no URL', () => {
      const value = 'not-a-url'

      expect(gitlab.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a branch commits feed with an atom suffix as its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master.atom'
      const expected = 'https://gitlab.com/alice/project/-/commits/master?format=atom'

      expect(getMainFeedUrl(value, [gitlab])).toBe(expected)
    })

    it('should return undefined for a branch commits feed already on its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master?format=atom'

      expect(getMainFeedUrl(value, [gitlab])).toBeUndefined()
    })

    it('should return undefined for a releases feed already on its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/releases.atom'

      expect(getMainFeedUrl(value, [gitlab])).toBeUndefined()
    })

    it('should return undefined for a dashboard feed with a token', () => {
      const value = 'https://gitlab.com/dashboard/projects.atom?feed_token=glft-12345'

      expect(getMainFeedUrl(value, [gitlab])).toBeUndefined()
    })

    it('should return undefined for a branch commits page', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master'

      expect(getMainFeedUrl(value, [gitlab])).toBeUndefined()
    })

    it('should return undefined for a branch commits feed on a self-hosted instance', () => {
      const value = 'https://gitlab.example.com/team/project/-/commits/master.atom'

      expect(getMainFeedUrl(value, [gitlab])).toBeUndefined()
    })

    it('should return undefined for a branch commits feed under a project of one segment', () => {
      const value = 'https://gitlab.com/alice/-/commits/master.atom'

      expect(getMainFeedUrl(value, [gitlab])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = gitlab.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(gitlab.pages.readUrl(value)).toBeUndefined()
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = gitlab.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      },
    )
  })
})
