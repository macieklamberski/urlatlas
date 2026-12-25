import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ucoz } from './ucoz.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.ucoz.ru/publ/',
    'site',
    { site: 'example', domain: 'ucoz.ru', scheme: 'https' },
  ],
  [
    'https://example.ucoz.ru/Load/',
    'site',
    { site: 'example', domain: 'ucoz.ru', scheme: 'https' },
  ],
  [
    'https://example.ucoz.ru/forum/',
    'site',
    { site: 'example', domain: 'ucoz.ru', scheme: 'https' },
  ],
  [
    'https://example.ucoz.ru/news/',
    'site',
    { site: 'example', domain: 'ucoz.ru', scheme: 'https' },
  ],
  ['https://example.ucoz.ua/', 'site', { site: 'example', domain: 'ucoz.ua', scheme: 'https' }],
  ['https://example.ucoz.club/', 'site', { site: 'example', domain: 'ucoz.club', scheme: 'https' }],
  ['https://example.ucoz.site/', 'site', { site: 'example', domain: 'ucoz.site', scheme: 'https' }],
  ['http://example.ucoz.pl/', 'site', { site: 'example', domain: 'ucoz.pl', scheme: 'http' }],
  ['http://example.ucoz.co.uk/', 'site', { site: 'example', domain: 'ucoz.co.uk', scheme: 'http' }],
  ['https://ucoz.ru/', 'platform', { domain: 'ucoz.ru', scheme: 'https' }],
  [
    'https://example.ucoz.kz/forum/0-0-0-37',
    'site',
    { site: 'example', domain: 'ucoz.kz', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.ucoz.ru/', 'platform', { domain: 'ucoz.ru', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://forum.example.ucoz.ru/',
  'https://example.com/',
  'https://www.example.com/',
  'https://example.org/',
  'http://example.com/news/',
  'https://example.com/forum/108-107-1',
  'https://example.at.ua/',
]

const rootPageCases: Array<PageCase> = [
  ['https://example.ucoz.ru/publ/', 'publ', { scheme: 'https', host: 'example.ucoz.ru' }],
  ['https://example.ucoz.ru/forum/', 'forum', { scheme: 'https', host: 'example.ucoz.ru' }],
  ['https://forum.example.ucoz.ru/', 'home', { scheme: 'https', host: 'forum.example.ucoz.ru' }],
  ['https://example.ucoz.ru/news/', 'news', { scheme: 'https', host: 'example.ucoz.ru' }],
  ['https://example.ucoz.ua/', 'home', { scheme: 'https', host: 'example.ucoz.ua' }],
  ['https://example.ucoz.club/', 'home', { scheme: 'https', host: 'example.ucoz.club' }],
  ['https://example.ucoz.site/', 'home', { scheme: 'https', host: 'example.ucoz.site' }],
  ['http://example.ucoz.pl/', 'home', { scheme: 'http', host: 'example.ucoz.pl' }],
  ['http://example.ucoz.co.uk/', 'home', { scheme: 'http', host: 'example.ucoz.co.uk' }],
  ['https://www.ucoz.ru/', 'platform', { scheme: 'https', domain: 'www.ucoz.ru' }],
  ['https://ucoz.ru/', 'platform', { scheme: 'https', domain: 'ucoz.ru' }],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://www.example.com/', 'home', { scheme: 'https', host: 'www.example.com' }],
  ['https://example.org/', 'home', { scheme: 'https', host: 'example.org' }],
  ['http://example.com/news/', 'news', { scheme: 'http', host: 'example.com' }],
  [
    'https://example.com/forum/108-107-1',
    'forum-section',
    { sectionId: '108', topic: '107-1', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.ucoz.kz/forum/0-0-0-37', 'forum', { scheme: 'https', host: 'example.ucoz.kz' }],
  ['http://www.example.ucoz.ru/news/rss', 'news', { scheme: 'http', host: 'www.example.ucoz.ru' }],
  ['https://example.at.ua/', 'home', { scheme: 'https', host: 'example.at.ua' }],
  ['https://example.at.ua/index/0-3', 'home', { scheme: 'https', host: 'example.at.ua' }],
  ['https://example.at.ua/gb/', 'home', { scheme: 'https', host: 'example.at.ua' }],
  [
    'https://example.at.ua/news/pro_shiny_shumnye_i_tikhie',
    'news',
    { scheme: 'https', host: 'example.at.ua' },
  ],
  [
    'https://example.at.ua/forum/108',
    'forum-section',
    { sectionId: '108', scheme: 'https', host: 'example.at.ua' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  ['https://example.ucoz.ru/Load/', 'load', { scheme: 'https', host: 'example.ucoz.ru' }],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/forum/12-0-0-37', 'https://example.org/forum/12'],
]

describe('ucoz', () => {
  it('should build the page of a forum topic', () => {
    const values = {
      host: 'example.org',
      sectionId: '12',
      topic: '5-1',
    }
    const expected = 'https://example.org/forum/12-5-1'

    expect(ucoz.buildUrl('forum-section', values)).toBe(expected)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(ucoz.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(ucoz, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(ucoz.readUrl(value)).toBeUndefined()
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(ucoz, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Forum/108-107-1'
    const options = { isAnyHost: true }
    const page = ucoz.readUrl(value, options)

    expect(page?.key).toBe('forum-section')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ucoz, [value, key, params], true)
    })

    it.each(edgeRootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(ucoz, [value, key, params], true, { base: [] })
      },
    )
  })
})
