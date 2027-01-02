import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { ipernity } from './ipernity.js'

const pageCases: Array<PageCase> = [
  ['https://www.ipernity.com/doc/alice/album/78445', 'album', { user: 'alice', albumId: '78445' }],
  ['https://www.ipernity.com/doc/alice/12', 'photo', { user: 'alice', photoId: '12' }],
  ['https://www.ipernity.com/blog/alice/12', 'article', { user: 'alice', articleId: '12' }],
  ['https://www.ipernity.com/group/30497', 'group', { group: '30497' }],
  ['https://www.ipernity.com/group/30497/discuss', 'group', { group: '30497' }],
  ['https://www.ipernity.com/blog/alice', 'blog', { user: 'alice' }],
  ['https://www.ipernity.com/home/alice', 'user', { user: 'alice' }],
  ['https://www.ipernity.com/user/alice', 'user', { user: 'alice' }],
  ['https://www.ipernity.com/doc/alice', 'user', { user: 'alice' }],
  ['https://www.ipernity.com/doc/alice/album/page/2', 'user', { user: 'alice' }],
  ['https://www.ipernity.com/', 'site', {}],
  ['https://www.ipernity.com/feed/doc?group_id=30497', 'group', { group: '30497' }],
  ['https://www.ipernity.com/feed/topic?group_id=30497', 'group', { group: '30497' }],
  ['https://www.ipernity.com/feed/post?user_id=alice', 'blog', { user: 'alice' }],
  ['https://www.ipernity.com/feed/doc?user_id=alice', 'user', { user: 'alice' }],
  ['https://api.ipernity.com/feed/doc?group_id=30497', 'group', { group: '30497' }],
  ['https://api.ipernity.com/feed/topic?group_id=30497', 'group', { group: '30497' }],
  ['https://api.ipernity.com/feed/post?user_id=alice', 'blog', { user: 'alice' }],
  ['https://api.ipernity.com/feed/doc?user_id=alice', 'user', { user: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://ipernity.com/home/alice', 'user', { user: 'alice' }],
  ['https://www.ipernity.com/home/alice/', 'user', { user: 'alice' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.ipernity.com/home/alice/photos', 'https://www.ipernity.com/home/alice'],
  [
    'https://api.ipernity.com/feed/doc?user_id=alice&format=rss',
    'https://www.ipernity.com/home/alice',
  ],
  ['https://www.ipernity.com/group/30497/discuss', 'https://www.ipernity.com/group/30497'],
  ['https://www.ipernity.com/blog/alice/page/2', 'https://www.ipernity.com/blog/alice'],
]

const refusedPageValues: Array<string> = [
  'https://www.ipernity.com/explore',
  'https://www.ipernity.com/feed/comments?doc_id=12',
  'https://example.com/home/alice',
]

describe('ipernity', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(ipernity, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(ipernity.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(ipernity.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(ipernity, [value, key, params], true)
    })
  })
})
