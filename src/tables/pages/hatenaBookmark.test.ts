import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { hatenaBookmark } from './hatenaBookmark.js'

const pageCases: Array<PageCase> = [
  ['https://b.hatena.ne.jp/hotentry.rss', 'hotentry', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  [
    'https://b.hatena.ne.jp/entrylist/it.rss',
    'entrylist',
    { category: 'it', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  ['https://b.hatena.ne.jp/hotentry', 'hotentry', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  ['https://b.hatena.ne.jp/hotentry/all', 'hotentry', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  [
    'https://b.hatena.ne.jp/entrylist/social',
    'entrylist',
    { category: 'social', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/q/%E7%8C%AB?target=text&sort=popular&page=2',
    'search',
    { query: ['猫'], target: 'text', sort: 'popular', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/q/rpg?date_range=5y&safe=on&users=5',
    'search',
    {
      query: ['rpg'],
      date_range: '5y',
      safe: 'on',
      users: '5',
      scheme: 'https',
      host: 'b.hatena.ne.jp',
    },
  ],
  [
    'https://b.hatena.ne.jp/q/rss/atom',
    'search',
    { query: ['rss', 'atom'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/search/tag?q=rpg&page=2',
    'search',
    { q: 'rpg', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/search/text?q=rpg&sort=recent',
    'search',
    { target: 'text', q: 'rpg', sort: 'recent', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/search/title?q=rpg',
    'search',
    { target: 'title', q: 'rpg', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/search/all?q=rpg',
    'user',
    { username: 'search', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/site/example.com/blog?sort=count',
    'site',
    { site: ['example.com', 'blog'], sort: 'count', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/site',
    'user',
    { username: 'site', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/alice.rss?tag=atom',
    'user',
    { username: 'alice', tag: 'atom', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/alice/bookmark?tag=atom',
    'user',
    { username: 'alice', tag: 'atom', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/hotentry/it/2024',
    'user',
    { username: 'hotentry', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  ['https://b.hatena.ne.jp/1alice', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  ['https://b.hatena.ne.jp/', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  [
    'https://b.hatena.ne.jp/site/example.com/caf%C3%A9',
    'site',
    { site: ['example.com', 'café'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/site/example.com/news%2Fweekly',
    'site',
    { site: ['example.com', 'news/weekly'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/bob-dev_jp',
    'user',
    { username: 'bob-dev_jp', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/ALice',
    'user',
    { username: 'ALice', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/ab',
    'user',
    { username: 'ab', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/abcdefghijklmnopqrstuvwxyzabcdefghijklmn',
    'user',
    {
      username: 'abcdefghijklmnopqrstuvwxyzabcdefghijklmn',
      scheme: 'https',
      host: 'b.hatena.ne.jp',
    },
  ],
  [
    'https://b.hatena.ne.jp/abc-',
    'user',
    { username: 'abc-', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  ['https://b.hatena.ne.jp/favicon.ico', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  ['https://b.hatena.ne.jp/-/my/config', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://b.hatena.ne.jp/hotentry/it/',
    'hotentry',
    { category: 'it', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  ['https://b.hatena.ne.jp/entrylist/', 'entrylist', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  ['https://b.hatena.ne.jp/q/', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  [
    'https://b.hatena.ne.jp/site/example.com/',
    'site',
    { site: ['example.com'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Q/rss',
    'search',
    { query: ['rss'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Site/example.com',
    'site',
    { site: ['example.com'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Hotentry/it',
    'hotentry',
    { category: 'it', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Hotentry/IT',
    'hotentry',
    { category: 'IT', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Hotentry/nope',
    'hotentry',
    { category: 'nope', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/alice.RSS',
    'user',
    { username: 'alice', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://hatena.ne.jp/alice',
  'https://f.hatena.ne.jp/alice',
  'https://example.com/hotentry/it',
  'https://b.hatena.ne.jp.example.com/alice',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://b.hatena.ne.jp/alice.rss', 'https://b.hatena.ne.jp/alice'],
  ['https://b.hatena.ne.jp/alice.rss?tag=travel', 'https://b.hatena.ne.jp/alice?tag=travel'],
  ['https://b.hatena.ne.jp/hotentry.rss', 'https://b.hatena.ne.jp/hotentry'],
  ['https://b.hatena.ne.jp/hotentry/all.rss', 'https://b.hatena.ne.jp/hotentry/all'],
  ['https://b.hatena.ne.jp/hotentry/it.rss', 'https://b.hatena.ne.jp/hotentry/it'],
  ['https://b.hatena.ne.jp/entrylist.rss', 'https://b.hatena.ne.jp/entrylist'],
  ['https://b.hatena.ne.jp/entrylist/all.rss', 'https://b.hatena.ne.jp/entrylist/all'],
  ['https://b.hatena.ne.jp/entrylist/it.rss', 'https://b.hatena.ne.jp/entrylist/it'],
]

describe('hatenaBookmark', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(hatenaBookmark, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://b.hatena.ne.jp/Entrylist'
    const page = hatenaBookmark.readUrl(value)

    expect(page?.key).toBe('entrylist')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(hatenaBookmark, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(hatenaBookmark.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(hatenaBookmark, [value, key, params], true)
    })
  })
})
