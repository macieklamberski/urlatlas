import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { wildApricot } from './wildApricot.js'

const anyHostPageCases: Array<PageCase> = [
  ['https://example.org/news', 'module', { path: ['news'], scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/Club-News?skip=10',
    'module',
    { path: ['Club-News'], scheme: 'https', host: 'example.org' },
  ],
  [
    'http://www.example.org/about/news',
    'module',
    { path: ['about', 'news'], scheme: 'http', host: 'www.example.org' },
  ],
  ['https://example.org/', 'home', { scheme: 'https', host: 'example.org' }],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  ['https://example.org/news/', 'module', { path: ['news'], scheme: 'https', host: 'example.org' }],
]

const feedPageCases: Array<PageCase> = [
  ['https://alice.wildapricot.org/RSS', 'home', { host: 'alice.wildapricot.org', scheme: 'https' }],
  [
    'https://alice.wildapricot.org/news/RSS',
    'module',
    {
      host: 'alice.wildapricot.org',
      path: ['news'],
      scheme: 'https',
    },
  ],
  [
    'https://alice.wildapricot.org/page-12345/BlogPost/67890/RSS',
    'module',
    {
      host: 'alice.wildapricot.org',
      path: ['page-12345'],
      id: '67890',
      scheme: 'https',
    },
  ],
  [
    'https://alice.wildapricot.org/page-12345/EventModule/67890/RSS',
    'module',
    {
      host: 'alice.wildapricot.org',
      path: ['page-12345'],
      id: '67890',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://alice.wildapricot.org/RSS', 'https://alice.wildapricot.org/'],
  ['https://alice.wildapricot.org/news/RSS', 'https://alice.wildapricot.org/news'],
  [
    'https://alice.wildapricot.org/page-12345/BlogPost/67890/RSS',
    'https://alice.wildapricot.org/page-12345',
  ],
  [
    'https://alice.wildapricot.org/page-12345/EventModule/67890/RSS',
    'https://alice.wildapricot.org/page-12345',
  ],
]

describe('wildApricot', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(wildApricot, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(wildApricot, [value, expected], false)
  })

  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(wildApricot, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s on any host as the %s page',
      (value, key, params) => {
        expectRead(wildApricot, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
