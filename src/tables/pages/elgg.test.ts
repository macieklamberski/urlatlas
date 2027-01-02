import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { elgg } from './elgg.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/community/activity',
    'activity',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/groups/profile/131022',
    'group',
    { groupId: '131022', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/friends/alice',
    'friends',
    { username: 'alice', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/blog/all',
    'section',
    { section: 'blog', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/groups/all',
    'section',
    { section: 'groups', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/blog/owner/alice',
    'user-section',
    {
      section: 'blog',
      username: 'alice',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  [
    'https://example.com/community/bookmarks/group/131022/all',
    'group-section',
    {
      section: 'bookmarks',
      groupId: '131022',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  [
    'https://example.com/community/discussion/view/3349356',
    'entry',
    {
      section: 'discussion',
      entryId: '3349356',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  [
    'https://example.com/community/groups/profile/131022/gardeners',
    'group',
    { groupId: '131022', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/profile/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/discussion/view/3349356/new-beds',
    'entry',
    {
      section: 'discussion',
      entryId: '3349356',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/community/activity/',
    'activity',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/friends/alice/',
    'friends',
    { username: 'alice', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/blog/all/',
    'section',
    { section: 'blog', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/blog/All',
    'section',
    { section: 'blog', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
]

describe('elgg', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(elgg, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(elgg, [value, key, params], true, { isAnyHost: true })
    })
  })
})
