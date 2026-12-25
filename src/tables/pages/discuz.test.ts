import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { discuz, discuzLegacy } from './discuz.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/forum.php?mod=forumdisplay&fid=22',
    'board',
    {
      boardId: '22',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/bbs/forumdisplay.php?fid=22&page=2',
    'board',
    {
      boardId: '22',
      scheme: 'https',
      host: 'example.com',
      base: ['bbs'],
    },
  ],
  [
    'https://example.com/bbs/?fid=22',
    'board',
    { boardId: '22', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/forum-22-1.html',
    'board',
    { boardId: '22', rest: '1.html', scheme: 'https', host: 'example.com' },
  ],
  [
    'http://example.org/bbs/forum-22-3.html',
    'board',
    { boardId: '22', rest: '3.html', scheme: 'http', host: 'example.org', base: ['bbs'] },
  ],
  [
    'https://example.com/bbs/archiver/fid-22.html',
    'board',
    { boardId: '22', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/bbs/archiver/?fid-22.html',
    'board',
    { boardId: '22', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/home.php?mod=space&uid=120506',
    'blog',
    { userId: '120506', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/bbs/home.php?mod=space&uid=120506&do=blog&view=me&from=space',
    'blog',
    { userId: '120506', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/bbs/home.php?mod=rss&uid=120506',
    'blog',
    { userId: '120506', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/space-uid-120506.html',
    'blog',
    { userId: '120506', scheme: 'https', host: 'example.com' },
  ],
  ['http://example.com/archiver/', 'site', { scheme: 'http', host: 'example.com' }],
  [
    'https://example.com/bbs/archiver/?tid-5.html',
    'site',
    { scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/forum.php?fid=all',
    'site',
    { script: 'forum.php', fid: 'all', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/thread-5-1-1.html',
    'site',
    { page: 'thread-5-1-1.html', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/bbs/', 'site', { scheme: 'https', host: 'example.com', base: ['bbs'] }],
  ['https://example.com/bbs', 'site', { scheme: 'https', host: 'example.com', base: ['bbs'] }],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
]

describe('discuz', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(discuz, [value, key, params], false, { isAnyHost: true })
  })

  it('should drop the signed key of a feed from its page', () => {
    const value = 'https://example.com/forum.php?mod=rss&fid=22&auth=abc123'
    const expected = 'https://example.com/forum.php?mod=forumdisplay&fid=22'

    expect(discuz.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should drop the signed key of a feed from its page on an older version', () => {
    const value = 'https://example.com/rss.php?fid=22&auth=abc123'
    const expected = 'https://example.com/forumdisplay.php?fid=22'

    expect(discuzLegacy.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should return undefined for a page without any host', () => {
    const value = 'https://example.com/forum-22-1.html'

    expect(discuz.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/forum.php?mod=forumdisplay&Fid=22'
    const options = { isAnyHost: true }
    const page = discuz.readUrl(value, options)

    expect(page?.key).toBe('board')
    expect(page?.isLenientMatch).toBe(true)
  })
})

describe('discuzLegacy', () => {
  it('should read a board page as the board page of Discuz! X', () => {
    const value = 'https://example.com/bbs/forum-22-1.html'
    const options = { isAnyHost: true }
    const page: UrlMatch<string, UrlRow> | undefined = discuzLegacy.readUrl(value, options)

    expect(page?.key).toBe('board')
    expect(page?.values).toEqual(discuz.readUrl(value, options)?.values)
  })
})
