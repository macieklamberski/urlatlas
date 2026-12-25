import { describe, expect, it } from 'bun:test'
import type { FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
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
  ['https://gitlab.com/inkscape/inkscape/issues.atom', { key: 'gitlab:issues' }],
  ['https://gitlab.com/inkscape/inkscape/issues?format=atom', { key: 'gitlab:issues' }],
  ['https://gitlab.com/BuildStream/nosoftware/alignment/issues.atom', { key: 'gitlab:issues' }],
  [
    'https://gitlab.com/inkscape/inkscape/-/merge_requests?format=atom',
    { key: 'gitlab:merge-requests' },
  ],
  ['https://gitlab.com/inkscape/inkscape/merge_requests.atom', { key: 'gitlab:merge-requests' }],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests?format=atom',
    { key: 'gitlab:merge-requests' },
  ],
  ['https://gitlab.com/inkscape/inkscape/tags?format=atom', { key: 'gitlab:tags' }],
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
  ['https://gitlab.com/alice/issues.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/alice/merge_requests.atom', { key: 'gitlab:activity' }],
  ['https://gitlab.com/groups/alicegroup/issues.atom', { key: 'gitlab:activity' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://gitlab.com/groups/fdroid/-/issues?format=atom',
    'https://gitlab.com/groups/fdroid/-/issues.atom',
  ],
  [
    'https://gitlab.com/groups/fdroid/-/merge_requests?format=atom',
    'https://gitlab.com/groups/fdroid/-/merge_requests.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/issues.atom',
    'https://gitlab.com/inkscape/inkscape/-/issues.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/issues?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/issues.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/-/issues?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/issues.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/issues.atom?state=opened',
    'https://gitlab.com/inkscape/inkscape/-/issues.atom?state=opened',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests.atom',
    'https://gitlab.com/inkscape/inkscape/-/merge_requests.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/merge_requests.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/-/merge_requests?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/merge_requests.atom',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/tags?format=atom',
    'https://gitlab.com/inkscape/inkscape/-/tags?format=atom',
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
    'https://gitlab.com/alicegroup/software/alice-sdk/issues.atom',
    'https://gitlab.com/alicegroup/software/alice-sdk/-/issues.atom',
  ],
  // A group may take a name GitLab reserves for its projects.
  [
    'https://gitlab.com/alicegroup/commits/alice-sdk/issues.atom',
    'https://gitlab.com/alicegroup/commits/alice-sdk/-/issues.atom',
  ],
  [
    'https://gitlab.com/alicegroup/software/commits/alice-sdk/-/issues.atom',
    'https://gitlab.com/alicegroup/software/commits/alice-sdk/-/issues.atom',
  ],
  // The commits of the branch `feature/issues`, and a file.
  [
    'https://gitlab.com/alice/project/commits/feature/issues.atom',
    'https://gitlab.com/alice/project/commits/feature/issues.atom',
  ],
  [
    'https://gitlab.com/alice/project/raw/main/issues.atom',
    'https://gitlab.com/alice/project/raw/main/issues.atom',
  ],
  [
    'https://gitlab.com/alice/project/Raw/main/issues.atom',
    'https://gitlab.com/alice/project/Raw/main/issues.atom',
  ],
  ['https://gitlab.com/alice/commits/issues.atom', 'https://gitlab.com/alice/commits/issues.atom'],
  ['https://gitlab.com/alice/issues.atom', 'https://gitlab.com/alice/issues.atom'],
  [
    'https://gitlab.com/groups/alicegroup/issues.atom',
    'https://gitlab.com/groups/alicegroup/issues.atom',
  ],
]

const feedLeftAloneUrls = [
  'https://gitlab.com/alice.atom/',
  'https://gitlab.com/alice/project.atom/',
  'https://gitlab.com/alice/project/-/releases.atom/',
  'https://gitlab.com/alice/project/-/tags/?format=atom',
  'https://gitlab.com/alice/project/-/commits/master/?format=atom',
  'https://gitlab.com/alice/commits/master?format=atom',
  'https://gitlab.com/alice/project/-/raw/main/issues.atom',
  'https://gitlab.com/groups/alicegroup/subgroup/tags?format=atom',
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
    'https://gitlab.com/flagtism/Extra-Flags-for-4chan/-/blob/master/misc/about-4chan-flags.png',
    'branch',
    {
      host: 'gitlab.com',
      project: ['flagtism', 'Extra-Flags-for-4chan'],
      branch: 'master',
      file: ['misc', 'about-4chan-flags.png'],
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
]

const edgePageCases: Array<PageCase> = [
  [
    'https://gitlab.com/alice.ATOM',
    'namespace',
    { host: 'gitlab.com', namespace: 'alice', scheme: 'https' },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/Tree/main',
    'branch',
    { host: 'gitlab.com', project: ['gitlab-org', 'gitlab'], branch: 'main', scheme: 'https' },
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
    'https://gitlab.com/gitlab-org/gitlab/',
    'project',
    { host: 'gitlab.com', project: ['gitlab-org', 'gitlab'], scheme: 'https' },
  ],
  [
    'https://gitlab.com/bobgroup/bobapp/-/tags/?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['bobgroup', 'bobapp'],
      feature: ['tags'],
      format: 'atom',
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
    'https://gitlab.com/group/tree',
    'project',
    { project: ['group', 'tree'], scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/0xa.atom',
    'namespace',
    { namespace: '0xa', scheme: 'https', host: 'gitlab.com' },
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

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://gitlab.com/alice.ATOM',
    'namespace',
    { namespace: 'alice', scheme: 'https', host: 'gitlab.com' },
  ],
  [
    'https://gitlab.com/gitlab-org/gitlab/-/Tree/main',
    'branch',
    { project: ['gitlab-org', 'gitlab'], branch: 'main', scheme: 'https', host: 'gitlab.com' },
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
]

const feedPageCases: Array<PageCase> = [
  [
    'https://gitlab.com/groups/alicegroup/-/issues.atom',
    'group',
    {
      host: 'gitlab.com',
      group: ['alicegroup'],
      feature: ['issues'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/groups/alicegroup/-/merge_requests.atom',
    'group',
    {
      host: 'gitlab.com',
      group: ['alicegroup'],
      feature: ['merge_requests'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/groups/alicegroup.atom',
    'group',
    {
      host: 'gitlab.com',
      group: ['alicegroup'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/project/-/releases.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['alice', 'project'],
      feature: ['releases'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/project/-/issues.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['alice', 'project'],
      feature: ['issues'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/project/-/merge_requests.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['alice', 'project'],
      feature: ['merge_requests'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/project/-/tags?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['alice', 'project'],
      feature: ['tags'],
      format: 'atom',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/project/-/commits/main?format=atom',
    'branch',
    {
      host: 'gitlab.com',
      project: ['alice', 'project'],
      branch: 'main',
      format: 'atom',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/project/-/commits/main.atom',
    'branch',
    {
      host: 'gitlab.com',
      project: ['alice', 'project'],
      branch: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/project/-/commits/main/src/index.ts?format=atom',
    'branch',
    {
      host: 'gitlab.com',
      project: ['alice', 'project'],
      branch: 'main',
      file: ['src', 'index.ts'],
      format: 'atom',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/project.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['alice', 'project'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/inkscape/inkscape/issues.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['inkscape', 'inkscape'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/inkscape/inkscape/issues?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['inkscape', 'inkscape'],
      format: 'atom',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['inkscape', 'inkscape'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['inkscape', 'inkscape'],
      format: 'atom',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/inkscape/inkscape/tags?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['inkscape', 'inkscape'],
      format: 'atom',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/inkscape/inkscape/commits/master.atom',
    'branch',
    {
      host: 'gitlab.com',
      project: ['inkscape', 'inkscape'],
      branch: 'master',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/alice/issues.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['alice', 'issues'],
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://gitlab.com/groups/alicegroup/-/issues.atom',
    'https://gitlab.com/groups/alicegroup/-/issues',
  ],
  [
    'https://gitlab.com/groups/alicegroup/-/merge_requests.atom',
    'https://gitlab.com/groups/alicegroup/-/merge_requests',
  ],
  ['https://gitlab.com/groups/alicegroup.atom', 'https://gitlab.com/groups/alicegroup'],
  [
    'https://gitlab.com/alice/project/-/releases.atom',
    'https://gitlab.com/alice/project/-/releases',
  ],
  ['https://gitlab.com/alice/project/-/issues.atom', 'https://gitlab.com/alice/project/-/issues'],
  [
    'https://gitlab.com/alice/project/-/merge_requests.atom',
    'https://gitlab.com/alice/project/-/merge_requests',
  ],
  [
    'https://gitlab.com/alice/project/-/tags?format=atom',
    'https://gitlab.com/alice/project/-/tags',
  ],
  [
    'https://gitlab.com/alice/project/-/commits/main?format=atom',
    'https://gitlab.com/alice/project/-/commits/main',
  ],
  [
    'https://gitlab.com/alice/project/-/commits/main.atom',
    'https://gitlab.com/alice/project/-/commits/main',
  ],
  [
    'https://gitlab.com/alice/project/-/commits/main/src/index.ts?format=atom',
    'https://gitlab.com/alice/project/-/commits/main/src/index.ts',
  ],
  ['https://gitlab.com/alice/project.atom', 'https://gitlab.com/alice/project'],
  ['https://gitlab.com/alice.atom', 'https://gitlab.com/alice'],
  [
    'https://gitlab.com/alice/project/-/issues.atom?feed_token=abc123',
    'https://gitlab.com/alice/project/-/issues',
  ],
  [
    'https://gitlab.com/alice/project/-/issues.atom?rss_token=abc123',
    'https://gitlab.com/alice/project/-/issues',
  ],
  [
    'https://gitlab.com/alice/project/-/issues.atom?private_token=abc123',
    'https://gitlab.com/alice/project/-/issues',
  ],
  ['https://gitlab.com/alice/project.atom?feed_token=abc123', 'https://gitlab.com/alice/project'],
  ['https://gitlab.com/alice.atom?feed_token=abc123', 'https://gitlab.com/alice'],
  [
    'https://gitlab.com/groups/example/-/issues.atom?feed_token=abc123',
    'https://gitlab.com/groups/example/-/issues',
  ],
  [
    'https://gitlab.com/alice/project/-/tags?format=atom&feed_token=abc123',
    'https://gitlab.com/alice/project/-/tags',
  ],
  [
    'https://gitlab.com/alice/project/-/issues.atom?state=opened&feed_token=abc123',
    'https://gitlab.com/alice/project/-/issues',
  ],
  [
    'https://gitlab.com/alice/project/-/issues.atom?state=opened&#038;feed_token=abc123',
    'https://gitlab.com/alice/project/-/issues',
  ],
  ['https://gitlab.com/alice/project.atom?access_token=abc123', 'https://gitlab.com/alice/project'],
  ['https://gitlab.com/alice/project.atom?job_token=abc123', 'https://gitlab.com/alice/project'],
  ['https://gitlab.com/inkscape/inkscape/issues.atom', 'https://gitlab.com/inkscape/inkscape'],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests.atom',
    'https://gitlab.com/inkscape/inkscape',
  ],
  ['https://gitlab.com/inkscape/inkscape/tags?format=atom', 'https://gitlab.com/inkscape/inkscape'],
  [
    'https://gitlab.com/inkscape/inkscape/commits/master.atom',
    'https://gitlab.com/inkscape/inkscape/commits/master',
  ],
]

describe('gitlab', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(gitlab, [value, expected], false)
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

    it('should return undefined for a route after the separator that no row lists', () => {
      const value = 'https://gitlab.com/alice/project/-/pipelines.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project feed under a project of one segment', () => {
      const value = 'https://gitlab.com/alice/-/releases.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the branch commits hint for a file under a folder named as a route', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master/groups/index.md?format=atom'
      const expected: FeedHint = { key: 'gitlab:branch-commits' }

      expect(gitlab.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a tags feed with its format in another letter case', () => {
      const value = 'https://gitlab.com/alice/project/-/tags?format=Atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an issues feed with its route in another letter case', () => {
      const value = 'https://gitlab.com/alice/project/-/Issues.atom'

      expect(gitlab.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the activity feed of a namespace', () => {
      const value = 'https://gitlab.com/alice'
      const params = { path: 'alice' }
      const expected = 'https://gitlab.com/alice.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })

    it('should build the activity feed of a project in a subgroup', () => {
      const value = 'https://gitlab.com/alicegroup/software/alice-sdk'
      const params = { path: 'alicegroup/software/alice-sdk' }
      const expected = 'https://gitlab.com/alicegroup/software/alice-sdk.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })

    it('should build the releases feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/releases.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params })).toBe(expected)
    })

    it('should build the releases feed of a project in a subgroup', () => {
      const value = 'https://gitlab.com/alicegroup/software/alice-sdk'
      const params = { project: 'alicegroup/software/alice-sdk' }
      const expected = 'https://gitlab.com/alicegroup/software/alice-sdk/-/releases.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params })).toBe(expected)
    })

    it('should build the tags feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/tags?format=atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tags', { values: params })).toBe(expected)
    })

    it('should build the issues feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/issues.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('issues', { values: params })).toBe(expected)
    })

    it('should build the merge requests feed of a project', () => {
      const value = 'https://gitlab.com/alice/project'
      const params = { project: 'alice/project' }
      const expected = 'https://gitlab.com/alice/project/-/merge_requests.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('merge-requests', { values: params })).toBe(expected)
    })

    it('should build the commits feed of a branch', () => {
      const value = 'https://gitlab.com/alice/project/-/tree/main'
      const params = {
        project: 'alice/project',
        branch: 'main',
      }
      const expected = 'https://gitlab.com/alice/project/-/commits/main?format=atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('branch-commits', { values: params })).toBe(expected)
    })

    it('should build a feed on the host of a self-hosted page', () => {
      const value = 'https://gitlab.example.com/team/project'
      const params = { project: 'team/project' }
      const expected = 'https://gitlab.example.com/team/project/-/releases.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('releases', { values: params })).toBe(expected)
    })

    it('should keep the scheme and the port of a self-hosted page served over http', () => {
      const value = 'http://gitlab.example.com:8080/team'
      const params = { path: 'team' }
      const expected = 'http://gitlab.example.com:8080/team.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })

    it('should build the issues feed of a group', () => {
      const value = 'https://gitlab.com/groups/alicegroup'
      const params = { group: 'alicegroup' }
      const expected = 'https://gitlab.com/groups/alicegroup/-/issues.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('group-issues', { values: params })).toBe(expected)
    })

    it('should build the merge requests feed of a subgroup', () => {
      const value = 'https://gitlab.com/groups/alicegroup/subgroup'
      const params = { group: 'alicegroup/subgroup' }
      const expected = 'https://gitlab.com/groups/alicegroup/subgroup/-/merge_requests.atom'
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('group-merge-requests', { values: params })).toBe(expected)
    })

    it('should return undefined for the releases feed of a project of one segment', () => {
      const value = 'https://gitlab.com/alice'
      const params = { project: 'alice' }
      const pageFeeds = gitlab.feeds.forSite(value)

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
      const pageFeeds = gitlab.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('branch-commits', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(gitlab, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [gitlab])).toBeUndefined()
    })

    it('should write a branch commits feed with an atom suffix as its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master.atom'
      const expected = 'https://gitlab.com/alice/project/-/commits/master?format=atom'

      expect(getMainFeedUrl(value, [gitlab])).toBe(expected)
    })

    it('should keep a branch commits feed already on its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/commits/master?format=atom'

      expect(getMainFeedUrl(value, [gitlab])).toBe(value)
    })

    it('should write a feed with no separator as its main URL on a self-hosted instance', () => {
      const value = 'https://gitlab.example.com/team/project/issues.atom'
      const expected = 'https://gitlab.example.com/team/project/-/issues.atom'

      expect(gitlab.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it('should keep a releases feed already on its main URL', () => {
      const value = 'https://gitlab.com/alice/project/-/releases.atom'

      expect(getMainFeedUrl(value, [gitlab])).toBe(value)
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
    it('should build the page of a namespace, not its feed', () => {
      const values = {
        namespace: 'alice',
        scheme: 'https',
        host: 'gitlab.com',
      }
      const expected = 'https://gitlab.com/alice'

      expect(gitlab.pages.buildUrl('namespace', values)).toBe(expected)
    })

    it('should keep the suffix of a raw file named as a feed', () => {
      const value = 'https://gitlab.com/alice/project/-/raw/main/feed.atom'
      const expected = 'https://gitlab.com/alice/project/-/raw/main/feed.atom'

      expect(gitlab.pages.getMainUrl(value)).toBe(expected)
    })

    it('should read a tags page in another format as the project page', () => {
      const value = 'https://gitlab.com/alice/project/-/tags?format=json'
      const page = gitlab.pages.readUrl(value)

      expect(page?.key).toBe('project')
    })

    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(gitlab.pages, [value, key, params], false)
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(gitlab.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(gitlab.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(gitlab.pages.readUrl(value)).toBeUndefined()
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(gitlab.pages, [value, key, params], false, { base: [] })
      },
    )

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://gitlab.com/Groups/somegroup'
      const page = gitlab.pages.readUrl(value)

      expect(page?.key).toBe('group')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(gitlab.pages, [value, key, params], true)
      })

      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          expectRead(gitlab.pages, [value, key, params], true, { base: [] })
        },
      )
    })
  })
})
