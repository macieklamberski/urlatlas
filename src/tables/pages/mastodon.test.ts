import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { mastodon } from './mastodon.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/@Bob',
    'profile',
    { username: 'Bob', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/Bob',
    'profile',
    { username: 'Bob', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/Bob/statuses/1',
    'profile',
    { username: 'Bob', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user.rss',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user.atom',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/user.json',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user@example.net',
    'profile',
    { username: 'user@example.net', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user@example.net.rss',
    'profile',
    { username: 'user@example.net', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/117299324947033108',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/with_replies',
    'replies',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/media',
    'media',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/tagged/news',
    'tagged',
    { username: 'user', tag: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/tagged',
    'profile',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/tags/javascript/',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/tags/javascript',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/with_replies.rss',
    'replies',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/media.json',
    'media',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/tagged/news.rss',
    'tagged',
    { username: 'user', tag: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/tags/javascript.rss',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/@user/With_replies',
    'replies',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/Media',
    'media',
    { username: 'user', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@user/Tagged/news',
    'tagged',
    { username: 'user', tag: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Users/Bob',
    'profile',
    { username: 'Bob', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Tags/javascript',
    'tag',
    { tag: 'javascript', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/users',
  'https://example.com/tags',
  'https://example.com/@',
  'https://example.com/about',
  'https://example.com/',
  'https://example.com/blog/@user',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/@alice.rss', 'https://example.org/@alice'],
  ['https://example.org/users/alice.atom', 'https://example.org/users/alice'],
  ['https://example.org/tags/news.rss', 'https://example.org/tags/news'],
  ['https://example.org/@alice/tagged/news.json', 'https://example.org/@alice/tagged/news'],
]

describe('mastodon', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(mastodon.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/@user.RSS'
    const options = { base: [] }
    const expected = 'profile'
    const page = mastodon.readUrl(value, options)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(mastodon, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(mastodon.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(mastodon, [value, key, params], true, { base: [] })
      },
    )
  })
})
