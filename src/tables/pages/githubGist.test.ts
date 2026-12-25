import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { githubGist } from './githubGist.js'

const pageCases: Array<PageCase> = [
  [
    'https://gist.github.com/alice',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/1234567890abcdef',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/public',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/secret',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice.atom',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/discover.atom',
    'discover',
    { host: 'gist.github.com', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/starred',
    'starred',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/forks',
    'forks',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/forked',
    'forks',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  ['https://gist.github.com/discover', 'discover', { host: 'gist.github.com', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://gist.github.com/alice/Starred',
    'starred',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/forks/',
    'forks',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/Forks',
    'forks',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  ['https://gist.github.com/Discover/', 'discover', { host: 'gist.github.com', scheme: 'https' }],
  ['https://gist.github.com/Discover', 'discover', { host: 'gist.github.com', scheme: 'https' }],
  ['https://gist.github.com/discover/', 'discover', { host: 'gist.github.com', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://gist.github.com/robots.txt',
  'https://gist.github.com/',
  'https://www.gist.github.com/octocat',
  'https://github.com/alice',
  'https://example.com/gist',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://gist.github.com/discover.atom', 'https://gist.github.com/discover'],
  ['https://gist.github.com/alice.atom', 'https://gist.github.com/alice'],
  ['https://gist.github.com/alice/forks.atom', 'https://gist.github.com/alice'],
  ['https://gist.github.com/alice/public.atom', 'https://gist.github.com/alice'],
  ['https://gist.github.com/alice/starred.atom', 'https://gist.github.com/alice/starred'],
  ['https://gist.github.com/alice/forked.atom', 'https://gist.github.com/alice/forks'],
]

describe('githubGist', () => {
  it.each(feedPageMainUrlCases)(
    'should write the feed %s as the page it follows, %s',
    (value, expected) => {
      expectMainUrl(githubGist, [value, expected], false)
    },
  )

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(githubGist, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(githubGist.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://gist.github.com/Discover.atom'
    const page = githubGist.readUrl(value)

    expect(page?.key).toBe('discover')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(githubGist, [value, key, params], true)
    })
  })
})
