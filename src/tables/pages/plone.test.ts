import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { plone } from './plone.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/plone/search?SearchableText=news',
    'search',
    { scheme: 'https', host: 'example.com', base: ['plone'], query: { SearchableText: 'news' } },
  ],
  [
    'https://example.com/@@search?SearchableText=news&portal_type=News%20Item',
    'search',
    {
      scheme: 'https',
      host: 'example.com',
      query: { SearchableText: 'news', portal_type: 'News Item' },
    },
  ],
  [
    'https://example.com/plone/@@search',
    'search',
    { scheme: 'https', host: 'example.com', base: ['plone'] },
  ],
  ['https://example.com/plone', 'site', { scheme: 'https', host: 'example.com', base: ['plone'] }],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://example.com/@@search/', 'search', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/Search', 'search', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/plone/@@Search',
    'search',
    { scheme: 'https', host: 'example.com', base: ['plone'] },
  ],
]

const feedPageCases: Array<PageCase> = [
  ['https://example.com/RSS', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/rss.xml', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/atom.xml', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/news/RSS',
    'site',
    {
      scheme: 'https',
      host: 'example.com',
      base: ['news'],
    },
  ],
  [
    'https://example.com/search_rss?SearchableText=bread',
    'search',
    {
      query: { SearchableText: 'bread' },
      scheme: 'https',
      host: 'example.com',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/RSS', 'https://example.com/'],
  ['https://example.com/rss.xml', 'https://example.com/'],
  ['https://example.com/atom.xml', 'https://example.com/'],
  ['https://example.com/news/RSS', 'https://example.com/news/'],
  [
    'https://example.com/search_rss?SearchableText=bread',
    'https://example.com/search?SearchableText=bread',
  ],
]

describe('plone', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(plone, [value, key, params], false, { isAnyHost: true })
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(plone.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(plone, [value, key, params], false, { isAnyHost: true })
  })

  it('should read the portal URL with a trailing slash as the site under its base', () => {
    const value = 'https://example.org/agency/'
    const options = {
      isAnyHost: true,
      base: ['agency'],
    }
    const page = plone.readUrl(value, options)

    expect(page?.key).toBe('site')
  })

  it('should not read a view below the portal as the site under its base', () => {
    const value = 'https://example.org/agency/folder_contents'
    const options = {
      isAnyHost: true,
      base: ['agency'],
    }

    expect(plone.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(plone, [value, key, params], true, { isAnyHost: true })
    })
  })
})
