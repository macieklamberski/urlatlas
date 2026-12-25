import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { proboards } from './proboards.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.proboards.com/',
    'forum',
    { forum: 'example', domain: 'proboards.com', scheme: 'https' },
  ],
  [
    'https://example.proboards.com/board/15/general-board',
    'forum',
    { forum: 'example', domain: 'proboards.com', scheme: 'https' },
  ],
  [
    'https://example.proboards.com/thread/71771/introductions',
    'forum',
    {
      forum: 'example',
      domain: 'proboards.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.freeforums.net/',
    'forum',
    { forum: 'example', domain: 'freeforums.net', scheme: 'https' },
  ],
  [
    'https://example.boards.net/',
    'forum',
    { forum: 'example', domain: 'boards.net', scheme: 'https' },
  ],
  [
    'https://example.forums.net/',
    'forum',
    { forum: 'example', domain: 'forums.net', scheme: 'https' },
  ],
  ['https://www.proboards.com/', 'platform', { host: 'www.proboards.com', scheme: 'https' }],
  ['https://www.freeforums.net/', 'platform', { host: 'www.freeforums.net', scheme: 'https' }],
  ['https://www.boards.net/', 'platform', { host: 'www.boards.net', scheme: 'https' }],
  ['https://www.forums.net/', 'platform', { host: 'www.forums.net', scheme: 'https' }],
  [
    'https://forum.example.proboards.com/',
    'platform',
    { host: 'forum.example.proboards.com', scheme: 'https' },
  ],
  ['https://proboards.com/', 'platform', { host: 'proboards.com', scheme: 'https' }],
  [
    'http://example.freeforums.net/',
    'forum',
    { forum: 'example', domain: 'freeforums.net', scheme: 'http' },
  ],
  [
    'https://example.freeforums.net/rss/public',
    'forum',
    { forum: 'example', domain: 'freeforums.net', scheme: 'https' },
  ],
  [
    'https://example.boards.net/rss/public/',
    'forum',
    { forum: 'example', domain: 'boards.net', scheme: 'https' },
  ],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com/', 'forum', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/app.js', 'forum', { scheme: 'https', host: 'example.com' }],
  ['https://forum.example.com/', 'forum', { scheme: 'https', host: 'forum.example.com' }],
  [
    'https://forum.example.com/thread/71771/introductions',
    'forum',
    { scheme: 'https', host: 'forum.example.com' },
  ],
  [
    'https://storage.proboards.com/1234/images/logo.png',
    'platform',
    { scheme: 'https', host: 'storage.proboards.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://forum.example.com/',
  'https://example.com/',
  'https://forum.example.com/thread/71771/introductions',
  'http://forum.example.com/',
]

describe('proboards', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(proboards, [value, key, params], false)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(proboards, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(proboards.readUrl(value)).toBeUndefined()
  })
})
