import { describe, expect, it } from 'bun:test'
import type { FeedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { homeland } from './homeland.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/topics/node12',
    'node',
    { node: '12', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/topics', 'topics', { scheme: 'https', host: 'example.com' }],
  ['https://example.org/topics', 'topics', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/topics/node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/topics/node41x', 'topics', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/', 'topics', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/topics/feed', 'topics', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/h_minghe',
    'user',
    { username: 'h_minghe', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/nine/', 'user', { username: 'nine', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/nine/feed',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/nine/followers',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
]

const feedPageMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.org/nine/feed', 'https://example.org/nine'],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/topics/Node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/Topics/node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
]

describe('homeland', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(homeland.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(homeland, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Topics/node12'
    const options = { isAnyHost: true }
    const page = homeland.readUrl(value, options)

    expect(page?.key).toBe('node')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(homeland, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
