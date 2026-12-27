import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { xenforo } from './xenforo.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.community.forum/',
    'board',
    { scheme: 'https', host: 'example.community.forum' },
  ],
  ['https://example.xenforo.cloud/', 'board', { scheme: 'https', host: 'example.xenforo.cloud' }],
  [
    'https://example.xenforo-hosting.com/',
    'board',
    { scheme: 'https', host: 'example.xenforo-hosting.com' },
  ],
  [
    'https://example.community.forum/forums/general.17/',
    'forum',
    { scheme: 'https', host: 'example.community.forum', forumPath: 'general.17' },
  ],
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://forum.example/f/general.2/',
    'forum',
    { forumPath: 'general.2', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/community/forums/general.2/',
    'forum',
    { forumPath: 'general.2', scheme: 'https', host: 'forum.example', base: ['community'] },
  ],
  [
    'https://example.com/forums/general.17',
    'forum',
    { forumPath: 'general.17', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/forums/general.17x/', 'board', { scheme: 'https', host: 'example.com' }],
  ['https://forum.example/threads/hello.5/', 'board', { scheme: 'https', host: 'forum.example' }],
  ['https://forum.example/', 'board', { scheme: 'https', host: 'forum.example' }],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://forum.example/Forums/general.2/',
    'forum',
    { forumPath: 'general.2', scheme: 'https', host: 'forum.example' },
  ],
]

const refusedAnyHostPageValues: Array<string> = ['example://example.com/forums/news.2/']

describe('xenforo', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(xenforo, [value, key, params], false)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(xenforo, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedAnyHostPageValues)('should return undefined on any host for %s', (value) => {
    const options = { isAnyHost: true }

    expect(xenforo.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Forums/general.17'
    const options = { isAnyHost: true }
    const page = xenforo.readUrl(value, options)

    expect(page?.key).toBe('forum')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(xenforo, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
