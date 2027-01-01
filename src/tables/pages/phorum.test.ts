import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { phorum } from './phorum.js'

const pageCases: Array<PageCase> = [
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
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/forum/List.php?5',
    'forum',
    { forumId: '5', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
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
})
