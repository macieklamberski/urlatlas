import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { github } from './github.js'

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
  it('should build the page of a user, not its feed', () => {
    const values = {
      owner: 'alice',
      scheme: 'https',
    }
    const expected = 'https://github.com/alice'

    expect(github.buildUrl('user', values)).toBe(expected)
  })

  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(github, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(github, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(github, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(github.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://github.com/Orgs/someorg'
    const page = github.readUrl(value)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(github, [value, key, params], true)
    })
  })
})
