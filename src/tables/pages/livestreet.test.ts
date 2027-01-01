import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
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
    'https://example.com/tag/yamaha/',
    'tag',
    { tag: 'yamaha', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Blog/events',
    'blog',
    { blog: 'events', scheme: 'https', host: 'example.com' },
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
})
