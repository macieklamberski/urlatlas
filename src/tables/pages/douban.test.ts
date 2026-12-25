import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { douban } from './douban.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.douban.com/people/alice/',
    'user',
    { host: 'www.douban.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://movie.douban.com/subject/1292052/',
    'subject',
    { host: 'movie.douban.com', subjectId: '1292052', scheme: 'https' },
  ],
  [
    'https://book.douban.com/subject/1/',
    'subject',
    { host: 'book.douban.com', subjectId: '1', scheme: 'https' },
  ],
  ['https://www.douban.com/', 'home', { host: 'www.douban.com', scheme: 'https' }],
  ['https://douban.com/', 'home', { host: 'douban.com', scheme: 'https' }],
  ['https://book.douban.com/', 'home', { host: 'book.douban.com', scheme: 'https' }],
  ['https://movie.douban.com/', 'home', { host: 'movie.douban.com', scheme: 'https' }],
  ['https://music.douban.com/', 'home', { host: 'music.douban.com', scheme: 'https' }],
  [
    'https://book.douban.com/subject/1084336/',
    'subject',
    { host: 'book.douban.com', subjectId: '1084336', scheme: 'https' },
  ],
  [
    'https://movie.douban.com/people/alice/',
    'user',
    { host: 'movie.douban.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://movie.douban.com/subject/36873464/',
    'subject',
    { host: 'movie.douban.com', subjectId: '36873464', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.douban.com/People/alice/',
    'user',
    { host: 'www.douban.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://book.douban.com/Subject/1084336/',
    'subject',
    { host: 'book.douban.com', subjectId: '1084336', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://book.douban.com/subject/1084336abc/',
  'https://www.douban.com/group/',
  'https://example.com/people/alice/',
  'https://accounts.douban.com/',
  'https://api.douban.com/people/alice/',
  'https://a.movie.douban.com/subject/1292052/',
  'https://example.com',
  'https://example.com/',
  'https://www.douban.com/group/explore',
]

describe('douban', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(douban, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(douban.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'https://www.douban.com/People/alice/'
    const page = douban.readUrl(value)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({ host: 'www.douban.com', username: 'alice', scheme: 'https' })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(douban, [value, key, params], true)
    })
  })
})
