import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { craftisian } from './craftisian.js'

const pageCases: Array<PageCase> = [
  ['https://craftisian.com/Dutchy', 'user', { username: 'Dutchy', scheme: 'https' }],
  [
    'https://craftisian.com/Dutchy/blogs',
    'user',
    { username: 'Dutchy', host: 'craftisian.com', scheme: 'https' },
  ],
  [
    'https://cards.craftisian.com/Dutchy',
    'user',
    { username: 'Dutchy', host: 'cards.craftisian.com', scheme: 'https' },
  ],
  [
    'https://craftisian.com/feed/blogs/Dutchy',
    'user',
    { username: 'Dutchy', host: 'craftisian.com', scheme: 'https' },
  ],
  [
    'https://cards.craftisian.com/feed/blogs/Dutchy',
    'user',
    { username: 'Dutchy', host: 'cards.craftisian.com', scheme: 'https' },
  ],
  ['https://craftisian.com/entries', 'blogs', { scheme: 'https' }],
  [
    'https://craftisian.com/entries/2685-open-house',
    'blogs',
    { host: 'craftisian.com', scheme: 'https' },
  ],
  ['https://craftisian.com/feed/blogs', 'blogs', { host: 'craftisian.com', scheme: 'https' }],
  ['https://craftisian.com/projects', 'projects', { scheme: 'https' }],
  [
    'https://craftisian.com/projects/15348-small-box',
    'projects',
    { host: 'craftisian.com', scheme: 'https' },
  ],
  ['https://craftisian.com/feed/projects', 'projects', { host: 'craftisian.com', scheme: 'https' }],
  ['https://craftisian.com/forums', 'topics', { scheme: 'https' }],
  ['https://craftisian.com/forums/page/2', 'topics', { host: 'craftisian.com', scheme: 'https' }],
  ['https://craftisian.com/feed/topics', 'topics', { host: 'craftisian.com', scheme: 'https' }],
  ['https://craftisian.com/questions', 'questions', { scheme: 'https' }],
  [
    'https://craftisian.com/questions/33-miter-sled-help',
    'questions',
    { host: 'craftisian.com', scheme: 'https' },
  ],
  [
    'https://craftisian.com/feed/questions',
    'questions',
    { host: 'craftisian.com', scheme: 'https' },
  ],
  [
    'https://craftisian.com/topics/1452-happy-holidays-everyone',
    'topics',
    { host: 'craftisian.com', scheme: 'https' },
  ],
  [
    'https://cards.craftisian.com/entries',
    'blogs',
    { host: 'cards.craftisian.com', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://craftisian.com/Dutchy/', 'user', { username: 'Dutchy', scheme: 'https' }],
]

const unreadUrls = ['https://craftisian.com/']

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://cards.craftisian.com/feed/blogs/Dutchy', 'https://craftisian.com/Dutchy'],
  ['https://craftisian.com/feed/blogs', 'https://craftisian.com/entries'],
  ['https://craftisian.com/feed/projects', 'https://craftisian.com/projects'],
  ['https://craftisian.com/feed/topics', 'https://craftisian.com/forums'],
  ['https://craftisian.com/feed/questions', 'https://craftisian.com/questions'],
]

describe('craftisian', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(craftisian, [value, key, params], false)
    })

    it.each(unreadUrls)('should return undefined for %s', (value) => {
      expect(craftisian.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(craftisian, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(craftisian, [value, expected], false)
    })
  })
})
