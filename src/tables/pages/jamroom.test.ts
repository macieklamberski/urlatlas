import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { jamroom } from './jamroom.js'

const pageCases: Array<PageCase> = [
  ['https://www.example.com/', 'home', { host: 'www.example.com' }],
  ['https://www.example.com/blog', 'blog', { host: 'www.example.com' }],
  ['https://www.example.com/timeline', 'timeline', { host: 'www.example.com' }],
  ['https://www.example.com/feed/blog', 'blog', { host: 'www.example.com' }],
  ['https://www.example.com/feed/timeline', 'timeline', { host: 'www.example.com' }],
  ['https://www.example.com/feed/forum', 'home', { module: 'forum', host: 'www.example.com' }],
  ['https://www.example.com/ultrajam', 'profile', { profile: 'ultrajam', host: 'www.example.com' }],
  [
    'https://www.example.com/ultrajam/blog/12/new-release',
    'profile',
    { profile: 'ultrajam', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/feed/blog/ultrajam',
    'profile',
    { module: 'blog', profile: 'ultrajam', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/feed/timeline/ultrajam',
    'profile',
    { module: 'timeline', profile: 'ultrajam', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/feed/forum/ultrajam',
    'profile',
    { module: 'forum', profile: 'ultrajam', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/feed/youtube/ultrajam',
    'profile',
    { module: 'youtube', profile: 'ultrajam', host: 'www.example.com' },
  ],
  ['https://www.example.com/feed/event', 'home', { module: 'event', host: 'www.example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.example.com/ultrajam/',
    'profile',
    { profile: 'ultrajam', host: 'www.example.com' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.example.com/feed/timeline/ultrajam', 'https://www.example.com/ultrajam'],
  ['https://www.example.com/ultrajam/blog/12/new-release', 'https://www.example.com/ultrajam'],
  ['https://www.example.com/feed/blog', 'https://www.example.com/blog'],
  ['https://www.example.com/feed/forum', 'https://www.example.com/'],
]

describe('jamroom', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(jamroom, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(jamroom, [value, key, params], true, { isAnyHost: true })
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(jamroom.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })
})
