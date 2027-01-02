import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { newsblur } from './newsblur.js'

const pageCases: Array<PageCase> = [
  ['https://samuel.newsblur.com/', 'user', { username: 'samuel', scheme: 'https' }],
  [
    'https://samuel.newsblur.com/story/example/6:1a2b3c',
    'user',
    { username: 'samuel', scheme: 'https' },
  ],
  [
    'https://www.newsblur.com/social/13/samuel',
    'user',
    { userId: '13', username: 'samuel', scheme: 'https' },
  ],
  [
    'https://www.newsblur.com/social/rss/13/samuel',
    'user',
    { userId: '13', username: 'samuel', scheme: 'https' },
  ],
  [
    'https://samuel.newsblur.com/social/rss/13/samuel',
    'user',
    { username: 'samuel', scheme: 'https' },
  ],
  ['https://samuel.newsblur.com/feed', 'user', { username: 'samuel', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://newsblur.com/social/rss/13/samuel',
    'user',
    { userId: '13', username: 'samuel', scheme: 'https' },
  ],
  [
    'https://www.newsblur.com/social/rss/13/samuel/',
    'user',
    { userId: '13', username: 'samuel', scheme: 'https' },
  ],
]

const unreadUrls = [
  'https://www.newsblur.com/',
  'https://newsblur.com/',
  'https://www.newsblur.com/social/rss/13',
  'https://www.newsblur.com/site/13/example',
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.newsblur.com/social/rss/13/samuel', 'https://samuel.newsblur.com/'],
  ['https://www.newsblur.com/social/13/samuel', 'https://samuel.newsblur.com/'],
]

describe('newsblur', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(newsblur, [value, key, params], false)
    })

    it.each(unreadUrls)('should return undefined for %s', (value) => {
      expect(newsblur.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(newsblur, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(newsblur, [value, expected], false)
    })
  })
})
