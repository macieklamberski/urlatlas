import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { bloggang } from './bloggang.js'

const pageCases: Array<PageCase> = [
  ['https://www.bloggang.com/mainblog.php?id=alice', 'blog', { username: 'alice' }],
  [
    'https://www.bloggang.com/viewblog.php?id=alice&date=25-11-2007&group=1&gblog=3',
    'post',
    { username: 'alice', date: '25-11-2007', group: '1', post: '3' },
  ],
  ['https://www.bloggang.com/viewdiary.php?id=alice&group=1', 'diary', { username: 'alice' }],
  ['https://www.bloggang.com/mainblog.php?id=bob', 'blog', { username: 'bob' }],
  ['http://www.bloggang.com/mainblog.php?id=alice', 'blog', { username: 'alice' }],
  [
    'https://alice.bloggang.com/',
    'blog',
    { username: 'alice', domain: 'bloggang.com', scheme: 'https' },
  ],
  [
    'https://carol_home.bloggang.com/',
    'blog',
    { username: 'carol_home', domain: 'bloggang.com', scheme: 'https' },
  ],
  [
    'https://bob.bloggang.com/',
    'blog',
    { username: 'bob', domain: 'bloggang.com', scheme: 'https' },
  ],
  [
    'http://alice.bloggang.com/x',
    'blog',
    { username: 'alice', domain: 'bloggang.com', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://bloggang.com/mainblog.php?id=alice', 'blog', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://www.bloggang.com/',
  'https://a.alice.bloggang.com/',
  'https://m.bloggang.com/mainblog.php?id=someone',
  'https://www.bloggang.com/follow.php?id=alice',
  'https://www.bloggang.com/admin/mainblog.php?id=alice',
  'https://www.bloggang.com/mainblog.php',
  'https://www.bloggang.com/mainblog.php?id=alice.example.com/x',
  'https://example.com/mainblog.php?id=alice',
  'https://example.com/',
  'https://m.bloggang.com/',
  'https://bloggang.com/',
]

describe('bloggang', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(bloggang, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bloggang.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.bloggang.com/Mainblog.php?id=alice'
    const page = bloggang.readUrl(value)

    expect(page?.key).toBe('blog')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(bloggang, [value, key, params], true)
    })
  })
})
