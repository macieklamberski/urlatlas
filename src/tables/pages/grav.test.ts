import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { grav } from './grav.js'

const rootPageCases: Array<PageCase> = [
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/post',
    'page',
    { path: ['blog', 'post'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/docs/page.html?x=1',
    'page',
    { path: ['docs', 'page'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/page:2',
    'page',
    { path: ['blog'], n: '2', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/page:2', 'home', { n: '2', scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog', 'page', { path: ['blog'], scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog/', 'page', { path: ['blog'], scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/page:2/',
    'page',
    { path: ['blog'], n: '2', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/page:2/', 'home', { n: '2', scheme: 'https', host: 'example.com' }],
]

const assetPageCases: Array<PageCase> = [
  [
    'https://getgrav.org/user/themes/quark/css/theme.min.css?v=1',
    'asset',
    { scheme: 'https', host: 'getgrav.org' },
  ],
  [
    'https://example.com/site/user/plugins/markdown-notices/assets/notices.css',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['site'] },
  ],
  [
    'http://example.org/user/themes/quark/js/scripts.js',
    'asset',
    { scheme: 'http', host: 'example.org' },
  ],
]

const feedPageCases: Array<PageCase> = [
  [
    'https://example.com/blog.rss',
    'page',
    {
      path: ['blog'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/blog.atom',
    'page',
    {
      path: ['blog'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  ['https://example.com/.rss', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/.atom', 'home', { scheme: 'https', host: 'example.com' }],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/blog.rss', 'https://example.com/blog'],
  ['https://example.com/blog.atom', 'https://example.com/blog'],
  ['https://example.com/.rss', 'https://example.com/'],
  ['https://example.com/.atom', 'https://example.com/'],
]

describe('grav', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(grav, [value, key, params], false, { isAnyHost: true })
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(grav.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/blog/Page:2'
    const options = { base: [] }
    const page = grav.readUrl(value, options)

    expect(page?.key).toBe('page')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(grav, [value, key, params], false, { base: [] })
  })

  it.each(assetPageCases)(
    'should read %s as the %s of a theme or a plugin under its base',
    (value, key, params) => {
      expectRead(grav, [value, key, params], false, { isAnyHost: true })
    },
  )

  it('should read a page with a trailing slash on any host as the page, not a base', () => {
    const value = 'https://example.com/blog/'
    const options = { isAnyHost: true }
    const expected = {
      path: ['blog'],
      scheme: 'https',
      host: 'example.com',
    }
    const page: UrlMatch<string, UrlRow> | undefined = grav.readUrl(value, options)

    expect(page?.key).toBe('page')
    expect(page?.values).toEqual(expected)
  })

  it('should read a page under the user folder outside themes and plugins as a page', () => {
    const value = 'https://example.com/user/pages/01.home'
    const options = { base: [] }
    const expected = {
      path: ['user', 'pages', '01.home'],
      scheme: 'https',
      host: 'example.com',
    }
    const page: UrlMatch<string, UrlRow> | undefined = grav.readUrl(value, options)

    expect(page?.key).toBe('page')
    expect(page?.values).toEqual(expected)
  })
})
