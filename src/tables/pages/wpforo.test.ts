import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wpforo } from './wpforo.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/community/',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/announcements/',
    'forum',
    { forum: 'announcements', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/announcements/paged/2/',
    'forum',
    {
      forum: 'announcements',
      pageNumber: '2',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  [
    'https://example.com/community/announcements/welcome/',
    'topic',
    {
      forum: 'announcements',
      topic: 'welcome',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  [
    'https://example.com/community/announcements/welcome/paged/2/',
    'topic',
    {
      forum: 'announcements',
      topic: 'welcome',
      pageNumber: '2',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  [
    'https://example.com/community/announcements/?type=rss2&forum=13&topic=0',
    'forum',
    { forum: 'announcements', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/community/announcements',
    'forum',
    { forum: 'announcements', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
]

describe('wpforo', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(wpforo, [value, key, params], false, { base: ['community'] })
  })

  it('should return undefined for a page outside the board', () => {
    const value = 'https://example.com/about/'
    const options = { base: ['community'] }

    expect(wpforo.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(wpforo, [value, key, params], true, { base: ['community'] })
    })
  })
})
