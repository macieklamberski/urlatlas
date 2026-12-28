import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { mybb } from './mybb.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/community/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  ['https://example.com/', 'board', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/community/forumdisplay.php?fid=12',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/forumdisplay.php?fid=news',
    'board',
    { script: 'forumdisplay.php', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/forum-12.html',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/forum-12-page-2.html',
    'forum',
    { forumId: '12', page: '2', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/showthread.php?tid=345',
    'thread',
    { threadId: '345', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/thread-345.html',
    'thread',
    { threadId: '345', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/thread-345-page-2.html',
    'thread',
    {
      threadId: '345',
      route: 'page',
      page: '2',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  [
    'https://example.com/community/thread-345-lastpost.html',
    'board',
    {
      script: 'thread-345-lastpost.html',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/community/Forum-12.html',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
]

describe('mybb', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(mybb, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/community/Forumdisplay.php?fid=12'
    const options = { isAnyHost: true }
    const page = mybb.readUrl(value, options)

    expect(page?.key).toBe('forum')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(mybb, [value, key, params], true, { isAnyHost: true })
    })
  })

  it('should read a long run of dots before a line break without slowing down', () => {
    const value = `https://example.com/${'.'.repeat(200_000)}%0A!`
    const options = { isAnyHost: true }
    const page = mybb.readUrl(value, options)

    expect(page?.key).toBe('board')
  })
})
