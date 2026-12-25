import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bookwyrm } from './bookwyrm.js'

const pageCases: Array<PageCase> = [
  [
    'https://bookwyrm.social/user/mouse',
    'profile',
    { username: 'mouse', scheme: 'https', host: 'bookwyrm.social' },
  ],
  [
    'https://bookwyrm.social/user/mouse/reviews',
    'user',
    { username: 'mouse', scheme: 'https', host: 'bookwyrm.social' },
  ],
  [
    'https://bookwyrm.social/user/mouse/books/to-read',
    'shelf',
    {
      username: 'mouse',
      shelf: 'to-read',
      scheme: 'https',
      host: 'bookwyrm.social',
    },
  ],
  [
    'https://bookwyrm.social/user/mouse/shelf/read?page=2',
    'shelf',
    {
      username: 'mouse',
      shelf: 'read',
      scheme: 'https',
      host: 'bookwyrm.social',
    },
  ],
  [
    'https://bookwyrm.social/user/mouse/books/read/rss',
    'shelf',
    {
      username: 'mouse',
      shelf: 'read',
      scheme: 'https',
      host: 'bookwyrm.social',
    },
  ],
  [
    'https://bookwyrm.social/user/mouse/lists/favourites',
    'user',
    { username: 'mouse', scheme: 'https', host: 'bookwyrm.social' },
  ],
  [
    'http://example.org/books/user/alice@example.com',
    'profile',
    { username: 'alice@example.com', scheme: 'http', host: 'example.org', base: ['books'] },
  ],
  [
    'http://example.org/books/user/alice@example.com/lists',
    'user',
    { username: 'alice@example.com', scheme: 'http', host: 'example.org', base: ['books'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://bookwyrm.social/user/mouse/',
    'profile',
    { username: 'mouse', scheme: 'https', host: 'bookwyrm.social' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://bookwyrm.social/',
  'https://bookwyrm.social/user',
  'https://bookwyrm.social/book/12345',
]

describe('bookwyrm', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bookwyrm, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(bookwyrm.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://bookwyrm.social/User/mouse'
    const options = { isAnyHost: true }
    const page = bookwyrm.readUrl(value, options)

    expect(page?.key).toBe('profile')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bookwyrm, [value, key, params], true, { isAnyHost: true })
    })
  })
})
