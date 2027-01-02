import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { livestreet } from './livestreet.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/blog/events/',
    'blog',
    { blog: 'events', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/events/page2/',
    'blog',
    { blog: 'events', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/events/1115.html',
    'topic',
    { blog: 'events', topicId: '1115', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/events/1115/summer-ride.html',
    'topic',
    { blog: 'events', topicId: '1115', slug: 'summer-ride', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/1115.html',
    'topic',
    { topicId: '1115', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/1115/summer-ride.html',
    'topic',
    { topicId: '1115', slug: 'summer-ride', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/events/summer-ride.story',
    'blog',
    { blog: 'events', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/blog/summer-ride.story', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/events/summer-ride.html',
    'blog',
    { blog: 'events', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/profile/alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/profile/alice/created/topics/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/my/alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/personal_blog/',
    'personal-blogs',
    { scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/comments/', 'comments', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index/new/', 'new-posts', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/new/', 'new-posts', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index/top/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/tag/yamaha/',
    'tag',
    { tag: 'yamaha', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/rss/blog/events/',
    'blog',
    { blog: 'events', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/rss/personal_blog/alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/rss/personal_blog/',
    'personal-blogs',
    { scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/rss/allcomments/', 'comments', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/rss/tag/yamaha/',
    'tag',
    { tag: 'yamaha', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/rss/comments/1115/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/rss/new/', 'home', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/rss/blog/events',
    'blog',
    { blog: 'events', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Blog/events',
    'blog',
    { blog: 'events', scheme: 'https', host: 'example.com' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://example.com/blog/1115/summer-ride.html',
    'https://example.com/blog/1115/summer-ride.html',
  ],
  [
    'https://example.com/blog/events/1115/summer-ride.html',
    'https://example.com/blog/events/1115/summer-ride.html',
  ],
]

describe('livestreet', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(livestreet, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(livestreet, [value, key, params], true, { isAnyHost: true })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(livestreet.getMainUrl(value, options)).toBe(expected)
    })
  })
})
