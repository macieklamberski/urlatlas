import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { vbulletinLegacy } from './vbulletin.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/forumdisplay.php?f=12',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forumdisplay.php?12-General-Chat',
    'forum',
    { forumId: '12', title: 'General-Chat', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forumdisplay.php?12',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forumdisplay.php?12&page=2',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/blog.php?u=13386',
    'blog',
    { userId: '13386', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php?23198-decensored',
    'blog',
    {
      userId: '23198',
      title: 'decensored',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/blog.php?23198',
    'blog',
    { userId: '23198', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/blog.php/8938-UR4UBQ',
    'blog',
    { userId: '8938', title: 'UR4UBQ', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php/8938?blogcategoryid=-1',
    'blog',
    { userId: '8938', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog_external.php?type=RSS2&bloguserid=23198',
    'blog',
    { userId: '23198', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php?userid=10504',
    'blog',
    { userId: '10504', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php?10504-neal/page2',
    'blog',
    {
      userId: '10504',
      title: 'neal',
      page: 'page2',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/forum/blog.php/10504-neal/page2',
    'blog',
    {
      userId: '10504',
      title: 'neal',
      page: 'page2',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/forum/blog.php?b=9456',
    'script',
    { entryId: '9456', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php?bt=77',
    'script',
    { commentId: '77', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php',
    'blogs',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog_external.php?type=RSS2',
    'blogs',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/clientscript/vbulletin-core.js?v=420',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/js/header-rollup-563.js',
    'rollup',
    { version: '563', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/js/header-rollup.js?c=1a2b',
    'rollup',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/showthread.php?t=1',
    'script',
    {
      script: 'showthread.php',
      threadId: '1',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/forum/other-gps-systems.html',
    'script',
    { page: 'other-gps-systems.html', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forumdisplay.php?f=general',
    'script',
    { script: 'forumdisplay.php', scheme: 'https', host: 'example.com' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/forumdisplay.php?F=28',
    'forum',
    { forumId: '28', scheme: 'https', host: 'example.com' },
  ],
]

describe('vbulletinLegacy', () => {
  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(vbulletinLegacy, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(vbulletinLegacy, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
