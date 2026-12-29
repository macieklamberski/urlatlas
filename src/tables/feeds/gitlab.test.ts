import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedHint, FeedSpellings } from '../../types.js'
import { gitlab } from './gitlab.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://gitlab.com/alice.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alice/project.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alicegroup/software/alice-sdk.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/dave/dave.net.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alicegroup/project/tree.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alice/project/-/releases.atom', { key: 'gitlab:releases' }],
  ['https://www.gitlab.com/alice/project/-/releases.atom', { key: 'gitlab:releases' }],
  ['https://gitlab.com/alicegroup/software/alice-sdk/-/releases.atom', { key: 'gitlab:releases' }],
  ['https://gitlab.com/alice/project/-/tags?format=atom', { key: 'gitlab:tags' }],
  ['https://gitlab.com/alice/project/-/issues.atom', { key: 'gitlab:issues' }],
  ['https://gitlab.com/alice/project/-/merge_requests.atom', { key: 'gitlab:merge-requests' }],
  ['https://gitlab.com/groups/alicegroup/-/issues.atom', { key: 'gitlab:group-issues' }],
  [
    'https://gitlab.com/groups/alicegroup/subgroup/-/merge_requests.atom',
    { key: 'gitlab:group-merge-requests' },
  ],
  ['https://gitlab.com/groups/fdroid/-/issues?format=atom', { key: 'gitlab:group-issues' }],
  [
    'https://gitlab.com/groups/fdroid/-/merge_requests?format=atom',
    { key: 'gitlab:group-merge-requests' },
  ],
  ['https://gitlab.com/groups/alicegroup.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/explore/projects/topics/python.atom', { key: 'gitlab:topic' }],
  ['https://gitlab.com/explore/projects/topics/issues.atom', { key: 'gitlab:topic' }],
  ['https://gitlab.com/explore/projects/topics/merge_requests.atom', { key: 'gitlab:topic' }],
  [
    'https://gitlab.com/alice/project/-/commits/master?format=atom',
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
  ['https://gitlab.com/inkscape/inkscape/-/issues?format=atom', { key: 'gitlab:issues' }],
  // GitLab allows a project named `issues`, and its activity feed has this address.
  ['https://gitlab.com/hdos/issues.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/piveau/community/issues.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/hdos/issues?format=atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/piveau/community/issues?format=atom', { key: 'gitlab:activity' }],
  [
    'https://gitlab.com/inkscape/inkscape/-/merge_requests?format=atom',
    { key: 'gitlab:merge-requests' },
  ],
  ['https://gitlab.com/explore/projects/topics/python?format=atom', { key: 'gitlab:topic' }],
  ['https://gitlab.com/inkscape/inkscape?format=atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/inkscape?format=atom', { key: 'gitlab:activity' }],
  // Projects named `merge_requests` and `tags` exist too.
  ['https://gitlab.com/jeritiana/merge_requests.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/jeritiana/merge_requests?format=atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/inkscape/inkscape/merge_requests.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/inkscape/inkscape/merge_requests?format=atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/valot/extensions/official/tags?format=atom', { key: 'gitlab:activity' }],
  [
    'https://gitlab.com/inkscape/inkscape/commits/master?format=atom',
    { key: 'gitlab:branch-commits' },
  ],
  ['https://gitlab.com/inkscape/inkscape/commits/master.atom', { key: 'gitlab:branch-commits' }],
  [
    'https://gitlab.com/inkscape/inkscape/commits/master/README.md?format=atom',
    { key: 'gitlab:branch-commits' },
  ],
  ['https://gitlab.com/alice/project/commits/tags?format=atom', { key: 'gitlab:branch-commits' }],
  ['https://gitlab.com/alice/project/commits/issues.atom', { key: 'gitlab:branch-commits' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://gitlab.com/hdos/issues.atom', 'https://gitlab.com/hdos/issues.atom'],
  [
    'https://gitlab.com/piveau/community/issues.atom',
    'https://gitlab.com/piveau/community/issues.atom',
  ],
  [
    'https://gitlab.com/piveau/community/issues.atom?state=opened',
    'https://gitlab.com/piveau/community/issues.atom?state=opened',
  ],
  ['https://gitlab.com/hdos/issues?format=atom', 'https://gitlab.com/hdos/issues?format=atom'],
  [
    'https://gitlab.com/piveau/community/issues?format=atom',
    'https://gitlab.com/piveau/community/issues?format=atom',
  ],
  [
    'https://gitlab.com/groups/fdroid/-/issues?format=atom',
    'https://gitlab.com/groups/fdroid/-/issues.atom',
  ],
  [
    'https://gitlab.com/groups/fdroid/-/merge_requests?format=atom',
    'https://gitlab.com/groups/fdroid/-/merge_requests.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/-/issues?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/issues.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/-/issues?format=atom&state=opened',
    'https://gitlab.com/inkscape/inkscape/-/issues.atom?state=opened',
  ],
  [
    'https://gitlab.com/inkscape/inkscape?format=atom',
    'https://gitlab.com/inkscape/inkscape?format=atom',
  ],
  [
    'https://gitlab.com/jeritiana/merge_requests.atom',
    'https://gitlab.com/jeritiana/merge_requests.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests?format=atom',
    'https://gitlab.com/inkscape/inkscape/merge_requests?format=atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/-/merge_requests?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/merge_requests.atom',
  ],
  [
    'https://gitlab.com/valot/extensions/official/tags?format=atom',
    'https://gitlab.com/valot/extensions/official/tags?format=atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/commits/master?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/commits/master?format=atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/commits/master.atom',
    'https://gitlab.com/inkscape/inkscape/-/commits/master?format=atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/commits/master/README.md?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/commits/master/README.md?format=atom',
  ],
  [
    'https://gitlab.com/alice/project/commits/master/src/commits/index.ts?format=atom',
    'https://gitlab.com/alice/project/-/commits/master/src/commits/index.ts?format=atom',
  ],
  [
    'https://gitlab.com/alicegroup/software/alice-sdk/-/issues?format=atom',
    'https://gitlab.com/alicegroup/software/alice-sdk/-/issues.atom',
  ],
  // A group may take a name GitLab reserves for its projects.
  [
    'https://gitlab.com/alicegroup/software/commits/alice-sdk/-/issues.atom',
    'https://gitlab.com/alicegroup/software/commits/alice-sdk/-/issues.atom',
  ],
]

const feedLeftAloneUrls = [
  'https://gitlab.com/alice.atom/',
  'https://gitlab.com/alice/project.atom/',
  'https://gitlab.com/alice/project/-/releases.atom/',
  'https://gitlab.com/alice/project/-/tags/?format=atom',
  'https://gitlab.com/alice/project/-/commits/master/?format=atom',
  'https://gitlab.com/alice/commits/master?format=atom',
]

describe('gitlab', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(gitlab, [value, expected], false)
    })

    it('should return undefined for a namespace page', () => {
      const value = 'https://gitlab.com/alice'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project page', () => {
      const value = 'https://gitlab.com/alice/project'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tags page', () => {
      const value = 'https://gitlab.com/alice/project/-/tags'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tags page in a format that is not atom', () => {
      const value = 'https://gitlab.com/alice/project/-/tags?format=rss'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an issues page', () => {
      const value = 'https://gitlab.com/alice/project/-/issues'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a branch commits page', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a subdomain of gitlab.com', () => {
      const value = 'https://about.gitlab.com/alice.atom'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a self-hosted instance', () => {
      const value = 'https://gitlab.example.com/team/project/-/releases.atom'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a route after the separator that no row lists', () => {
      const value = 'https://gitlab.com/alice/project/-/pipelines.atom'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project feed under a project of one segment', () => {
      const value = 'https://gitlab.com/alice/-/releases.atom'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return the branch commits hint for a file under a folder named as a route', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master/groups/index.md?format=atom'
      const expected: FeedHint = { key: 'gitlab:branch-commits' }

      expect(gitlab.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a tags feed with its format in another letter case', () => {
      const value = 'https://gitlab.com/alice/project/-/tags?format=Atom'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an issues feed with its route in another letter case', () => {
      const value = 'https://gitlab.com/alice/project/-/Issues.atom'

      expect(gitlab.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the activity feed of a namespace', () => {
      const value = 'https://gitlab.com/alice'
      const params = { path: 'alice' }
      const expected = 'https://gitlab.com/alice.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })

    it('should build the activity feed of a project in a subgroup', () => {
      const value = 'https://gitlab.com/alicegroup/software/alice-sdk'
      const params = { path: 'alicegroup/software/alice-sdk' }
      const expected = 'https://gitlab.com/alicegroup/software/alice-sdk.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })

    it('should build the releases feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/releases.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params })).toBe(expected)
    })

    it('should build the releases feed of a project in a subgroup', () => {
      const value = 'https://gitlab.com/alicegroup/software/alice-sdk'
      const params = { project: 'alicegroup/software/alice-sdk' }
      const expected = 'https://gitlab.com/alicegroup/software/alice-sdk/-/releases.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params })).toBe(expected)
    })

    it('should build the tags feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/tags?format=atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('tags', { values: params })).toBe(expected)
    })

    it('should build the issues feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/issues.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('issues', { values: params })).toBe(expected)
    })

    it('should build the merge requests feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/merge_requests.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('merge-requests', { values: params })).toBe(expected)
    })

    it('should build the commits feed of a branch', () => {
      const value = 'https://gitlab.com/alice/project/-/tree/main'
      const params = {
        project: 'alice/project',
        branch: 'main',
      }
      const expected = 'https://gitlab.com/alice/project/-/commits/main?format=atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('branch-commits', { values: params })).toBe(expected)
    })

    it('should build a feed on the host of a self-hosted page', () => {
      const value = 'https://gitlab.example.com/team/project'
      const params = { project: 'team/project' }
      const expected = 'https://gitlab.example.com/team/project/-/releases.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params })).toBe(expected)
    })

    it('should keep the scheme and the port of a self-hosted page served over http', () => {
      const value = 'http://gitlab.example.com:8080/team'
      const params = { path: 'team' }
      const expected = 'http://gitlab.example.com:8080/team.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })

    it('should build the issues feed of a group', () => {
      const value = 'https://gitlab.com/groups/alicegroup'
      const params = { group: 'alicegroup' }
      const expected = 'https://gitlab.com/groups/alicegroup/-/issues.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('group-issues', { values: params })).toBe(expected)
    })

    it('should build the merge requests feed of a subgroup', () => {
      const value = 'https://gitlab.com/groups/alicegroup/subgroup'
      const params = { group: 'alicegroup/subgroup' }
      const expected = 'https://gitlab.com/groups/alicegroup/subgroup/-/merge_requests.atom'
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('group-merge-requests', { values: params })).toBe(expected)
    })

    it('should return undefined for the releases feed of a project of one segment', () => {
      const value = 'https://gitlab.com/alice'
      const params = { project: 'alice' }
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the commits feed of a branch in every spelling', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = {
        project: 'alice/project',
        branch: 'main',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://gitlab.com/alice/project/-/commits/main?format=atom',
          'https://gitlab.com/alice/project/-/commits/main.atom',
          'https://gitlab.com/alice/project/commits/main?format=atom',
          'https://gitlab.com/alice/project/commits/main.atom',
        ],
        hint: { key: 'gitlab:branch-commits' },
      }
      const pageFeeds = gitlab.forSite(value)

      expect(pageFeeds?.getFeedSpellings('branch-commits', { values: params })).toEqual(expected)
    })
  })

  describe('readUrl', () => {
    it('should keep the name of a project named issues in its path', () => {
      const value = 'https://gitlab.com/piveau/community/issues?format=atom'
      const expected = {
        scheme: 'https',
        host: 'gitlab.com',
        path: ['piveau', 'community', 'issues'],
      }
      const match = gitlab.readUrl(value)

      expect(match?.values).toEqual(expected)
    })

    it('should return undefined for an issues path with a separator before a project', () => {
      const value = 'https://gitlab.com/alice/-/project/issues?format=atom'

      expect(gitlab.readUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(gitlab, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(gitlab.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should write a branch commits feed with an atom suffix as its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master.atom'
      const expected = 'https://gitlab.com/alice/project/-/commits/master?format=atom'

      expect(gitlab.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a branch commits feed already on its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master?format=atom'

      expect(gitlab.getMainFeedUrl(value)).toBe(value)
    })

    it('should write a feed with no separator as its main URL on a self-hosted instance', () => {
      const value = 'https://gitlab.example.com/team/project/commits/master.atom'
      const expected = 'https://gitlab.example.com/team/project/-/commits/master?format=atom'

      expect(gitlab.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it('should keep a releases feed already on its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/releases.atom'

      expect(gitlab.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a branch commits page', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master'

      expect(gitlab.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a branch commits feed on a self-hosted instance', () => {
      const value = 'https://gitlab.example.com/team/project/-/commits/master.atom'

      expect(gitlab.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a branch commits feed under a project of one segment', () => {
      const value = 'https://gitlab.com/alice/-/commits/master.atom'

      expect(gitlab.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
