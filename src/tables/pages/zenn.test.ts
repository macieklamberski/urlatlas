import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { zenn } from './zenn.js'

const pageCases: Array<PageCase> = [
  ['https://zenn.dev/alice99', 'user', { username: 'alice99' }],
  ['https://zenn.dev/alice99/articles/some-article', 'post', { username: 'alice99' }],
  ['https://zenn.dev/topics/react', 'topic', { topic: 'react' }],
  ['https://zenn.dev/topics/react/feed', 'topic', { topic: 'react' }],
  ['https://zenn.dev/p/team_zenn', 'publication', { publication: 'team_zenn' }],
  ['https://zenn.dev/scraps/new', 'scraps', { route: 'new' }],
  ['https://zenn.dev/', 'home', {}],
  ['https://zenn.dev', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.zenn.dev/alice99', 'user', { username: 'alice99' }],
  ['https://zenn.dev/P/team_zenn', 'publication', { publication: 'team_zenn' }],
  ['https://zenn.dev/alice99/', 'user', { username: 'alice99' }],
]

const refusedPageValues: Array<string> = ['https://example.com/alice99', 'https://example.com']

const feedPageCases: Array<PageCase> = [
  ['https://zenn.dev/feed', 'home', { scheme: 'https' }],
  ['https://zenn.dev/alice/feed', 'user', { username: 'alice', scheme: 'https' }],
  ['https://zenn.dev/alice/feed?all=1', 'user', { username: 'alice', scheme: 'https' }],
  ['https://zenn.dev/topics/react/feed', 'topic', { topic: 'react', scheme: 'https' }],
  ['https://zenn.dev/p/example/feed', 'publication', { publication: 'example', scheme: 'https' }],
  [
    'https://zenn.dev/alice/feed?all=0',
    'user',
    {
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://zenn.dev/alice/feed?all=',
    'user',
    {
      username: 'alice',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://zenn.dev/feed', 'https://zenn.dev/'],
  ['https://zenn.dev/alice/feed', 'https://zenn.dev/alice'],
  ['https://zenn.dev/alice/feed?all=1', 'https://zenn.dev/alice'],
  ['https://zenn.dev/topics/react/feed', 'https://zenn.dev/topics/react'],
  ['https://zenn.dev/p/example/feed', 'https://zenn.dev/p/example'],
  ['https://zenn.dev/alice/feed?all=0', 'https://zenn.dev/alice'],
  ['https://zenn.dev/alice/feed?all=', 'https://zenn.dev/alice'],
]

describe('zenn', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(zenn, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(zenn, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://zenn.dev/Topics/react'
    const expected = 'topic'
    const page = zenn.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(zenn, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(zenn.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(zenn, [value, key, params], true)
    })
  })
})
