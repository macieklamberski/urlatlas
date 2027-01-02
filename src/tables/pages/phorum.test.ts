import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { phorum } from './phorum.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/forum/list.php?5,page=2',
    'forum',
    { forumId: '5', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/read.php?5,1204,page=2',
    'thread',
    { forumId: '5', threadId: '1204', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/list.php?5',
    'forum',
    { forumId: '5', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/read.php?5,1204',
    'thread',
    { forumId: '5', threadId: '1204', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/read.php?5,1204,1377',
    'thread',
    {
      forumId: '5',
      threadId: '1204',
      messageId: '1377',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/forum/index.php',
    'home',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/forum/feed.php?0,type=rss',
    'home',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/feed.php?5,type=rss',
    'forum',
    { forumId: '5', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/feed.php?5,replies=1,type=rss',
    'forum',
    { forumId: '5', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/feed.php?5,1204,type=rss',
    'thread',
    { forumId: '5', threadId: '1204', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/forum/List.php?5',
    'forum',
    { forumId: '5', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/forum/list.php?5,page=2', 'https://example.com/forum/list.php?5'],
  ['https://example.com/forum/read.php?5,1204,page=2', 'https://example.com/forum/read.php?5,1204'],
]

describe('phorum', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(phorum, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(phorum, [value, key, params], true, { isAnyHost: true })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(phorum.getMainUrl(value, options)).toBe(expected)
    })

    it('should return undefined for a page whose folder is unknown', () => {
      const value = 'https://example.com/forum/profile.php?5,31'
      const options = { isAnyHost: true }

      expect(phorum.getMainUrl(value, options)).toBeUndefined()
    })
  })
})
