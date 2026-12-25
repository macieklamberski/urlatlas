import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { goope } from './goope.js'

const pageCases: Array<PageCase> = [
  ['https://r.goope.jp/example/info/1234567', 'site', { site: 'example' }],
  ['https://r.goope.jp/example/t_123456/menu', 'site', { site: 'example' }],
  ['https://r.goope.jp/example/shokokai/member/info/', 'members', { site: 'example' }],
  ['https://r.goope.jp/', 'platform', { label: 'r', domain: 'goope.jp', scheme: 'https' }],
  ['https://admin.goope.jp/', 'platform', { label: 'admin', domain: 'goope.jp', scheme: 'https' }],
  ['https://r.goope.jp/example', 'site', { site: 'example' }],
  ['https://goope.jp/', 'platform', { scheme: 'https' }],
  ['https://r.goope.jp/example/shokokai/', 'association', { site: 'example' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/',
    'association',
    { site: 'example', templateId: '123456' },
  ],
  ['http://r.goope.jp/example/', 'site', { site: 'example' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/member/feed.rss',
    'members',
    { site: 'example', templateId: '123456' },
  ],
  [
    'https://r.goope.jp/example/t_123456/shokokai/feed.rss',
    'association',
    { site: 'example', templateId: '123456' },
  ],
  ['https://r.goope.jp/qr/example', 'qr', {}],
  ['https://r.goope.jp/img/icon/rss2.png', 'site', { site: 'img' }],
  ['https://cdn.goope.jp/12345/5ff7f4b32d656.ico', 'asset', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/info/1234567',
  'https://example.com/t_123456',
  'https://example.com/shokokai/member/2/',
  'https://example.com/shokokai/',
  'https://example.com/',
  'http://example.com/info/1234567',
  'https://example.com/t_123456/',
  'https://example.com/t_123456/shokokai/member/',
]

const rootPageCases: Array<PageCase> = [
  ['https://r.goope.jp/example/info/1234567', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  ['https://r.goope.jp/example/t_123456/menu', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  [
    'https://r.goope.jp/example/shokokai/member/info/',
    'site',
    { scheme: 'https', host: 'r.goope.jp' },
  ],
  ['https://r.goope.jp/', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  ['https://admin.goope.jp/', 'site', { scheme: 'https', host: 'admin.goope.jp' }],
  ['https://r.goope.jp/example', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  ['https://goope.jp/', 'site', { scheme: 'https', host: 'goope.jp' }],
  ['https://r.goope.jp/example/shokokai/', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/',
    'site',
    { scheme: 'https', host: 'r.goope.jp' },
  ],
  ['http://r.goope.jp/example/', 'site', { scheme: 'http', host: 'r.goope.jp' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/member/feed.rss',
    'site',
    { scheme: 'https', host: 'r.goope.jp' },
  ],
  [
    'https://r.goope.jp/example/t_123456/shokokai/feed.rss',
    'site',
    { scheme: 'https', host: 'r.goope.jp' },
  ],
  ['https://example.com/info/1234567', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/t_123456', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/shokokai/member/2/', 'members', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/shokokai/', 'association', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['http://example.com/info/1234567', 'site', { scheme: 'http', host: 'example.com' }],
  ['https://example.com/t_123456/', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/t_123456/shokokai/member/',
    'members',
    { templateId: '123456', scheme: 'https', host: 'example.com' },
  ],
]

describe('goope', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(goope, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(goope.readUrl(value)).toBeUndefined()
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(goope, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word', () => {
    const value = 'https://r.goope.jp/example/Shokokai/member/info/'
    const page = goope.readUrl(value)

    expect(page?.key).toBe('members')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({ site: 'example', scheme: 'https' })
  })
})
