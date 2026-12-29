import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { gitlab } from './gitlab.js'

const pageCases: Array<PageCase> = [
  [
    'https://gitlab.com/explore/projects/topics/python',
    'topic',
    { host: 'gitlab.com', topic: 'python', scheme: 'https' },
  ],
  [
    'https://gitlab.com/explore/projects/topics/python.atom',
    'topic',
    { host: 'gitlab.com', topic: 'python', scheme: 'https' },
  ],
  [
    'https://gitlab.com/explore/projects/topics/issues',
    'topic',
    { host: 'gitlab.com', topic: 'issues', scheme: 'https' },
  ],
  [
    'https://gitlab.com/explore/projects/topics/2d%20renderer',
    'topic',
    { host: 'gitlab.com', topic: '2d renderer', scheme: 'https' },
  ],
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
    'https://gitlab.com/piveau/community/issues.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['piveau', 'community', 'issues'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/piveau/community/issues?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['piveau', 'community', 'issues'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests.atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['inkscape', 'inkscape', 'merge_requests'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['inkscape', 'inkscape', 'merge_requests'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/valot/extensions/official/tags?format=atom',
    'project',
    {
      host: 'gitlab.com',
      project: ['valot', 'extensions', 'official', 'tags'],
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

const legacyPageCases: Array<PageCase> = [
  [
    'https://gitlab.com/staltz/manyverse/wikis/roadmap',
    'project',
    {
      host: 'gitlab.com',
      project: ['staltz', 'manyverse'],
      page: ['roadmap'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/cli/wikis',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'cli'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/staltz/manyverse/blob/master/README.md',
    'branch',
    {
      host: 'gitlab.com',
      project: ['staltz', 'manyverse'],
      branch: 'master',
      file: ['README.md'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/cli/raw/main/README.md',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'cli'],
      page: ['main', 'README.md'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/cli/blame/main/README.md',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'cli'],
      page: ['main', 'README.md'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/cli/merge_requests',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'cli', 'merge_requests'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/cli/merge_requests/1',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'cli'],
      page: ['1'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/cli/issues/1000',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'cli'],
      issue: '1000',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/drobilla/patchage/issues/new',
    'project',
    {
      host: 'gitlab.com',
      project: ['drobilla', 'patchage'],
      issue: 'new',
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/gitlab-org/cli/issues',
    'project',
    {
      host: 'gitlab.com',
      project: ['gitlab-org', 'cli', 'issues'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/edwardhilgendorf_ultimate_group/public/issues/start-date-field-in-issues',
    'project',
    {
      host: 'gitlab.com',
      project: [
        'edwardhilgendorf_ultimate_group',
        'public',
        'issues',
        'start-date-field-in-issues',
      ],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/davinkevin.fr/issues/spring/test-infinite-sse-with-mvc',
    'project',
    {
      host: 'gitlab.com',
      project: ['davinkevin.fr', 'issues', 'spring', 'test-infinite-sse-with-mvc'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/valot/extensions/official/tags',
    'project',
    {
      host: 'gitlab.com',
      project: ['valot', 'extensions', 'official', 'tags'],
      scheme: 'https',
    },
  ],
  [
    'https://gitlab.com/pisgah.dev/openshift/ci/pipelines',
    'project',
    {
      host: 'gitlab.com',
      project: ['pisgah.dev', 'openshift', 'ci', 'pipelines'],
      scheme: 'https',
    },
  ],
]

const legacyPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://gitlab.com/staltz/manyverse/wikis/roadmap',
    'https://gitlab.com/staltz/manyverse/wikis/roadmap',
  ],
  // A folder inside the repository can be named after a route.
  [
    'https://gitlab.com/gitlab-org/gitlab/blob/master/app/assets/javascripts/blob/viewer/index.js',
    'https://gitlab.com/gitlab-org/gitlab/blob/master/app/assets/javascripts/blob/viewer/index.js',
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://gitlab.com/explore/projects/topics/python.atom',
    'https://gitlab.com/explore/projects/topics/python',
  ],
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
  ['https://gitlab.com/piveau/community/issues.atom', 'https://gitlab.com/piveau/community/issues'],
  [
    'https://gitlab.com/inkscape/inkscape/merge_requests.atom',
    'https://gitlab.com/inkscape/inkscape/merge_requests',
  ],
  [
    'https://gitlab.com/valot/extensions/official/tags?format=atom',
    'https://gitlab.com/valot/extensions/official/tags',
  ],
  [
    'https://gitlab.com/inkscape/inkscape/commits/master.atom',
    'https://gitlab.com/inkscape/inkscape/commits/master',
  ],
]

describe('gitlab', () => {
  it('should build the page of a namespace, not its feed', () => {
    const values = {
      namespace: 'alice',
      scheme: 'https',
      host: 'gitlab.com',
    }
    const expected = 'https://gitlab.com/alice'

    expect(gitlab.buildUrl('namespace', values)).toBe(expected)
  })

  it('should keep the suffix of a raw file named as a feed', () => {
    const value = 'https://gitlab.com/alice/project/-/raw/main/feed.atom'
    const expected = 'https://gitlab.com/alice/project/-/raw/main/feed.atom'

    expect(gitlab.getMainUrl(value)).toBe(expected)
  })

  it('should read a tags page in another format as the project page', () => {
    const value = 'https://gitlab.com/alice/project/-/tags?format=json'
    const page = gitlab.readUrl(value)

    expect(page?.key).toBe('project')
  })

  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(gitlab, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(gitlab, [value, expected], false)
  })

  it.each(legacyPageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(gitlab, [value, key, params], false)
  })

  it.each(legacyPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(gitlab, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(gitlab, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(gitlab.readUrl(value)).toBeUndefined()
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(gitlab, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://gitlab.com/Groups/somegroup'
    const page = gitlab.readUrl(value)

    expect(page?.key).toBe('group')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(gitlab, [value, key, params], true)
    })

    it.each(edgeRootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(gitlab, [value, key, params], true, { base: [] })
      },
    )
  })
})
