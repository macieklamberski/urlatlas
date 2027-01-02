import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { craftisian } from './craftisian.js'

const pageCases: Array<PageCase> = [
  ['https://craftisian.com/dutchy', 'user', { username: 'dutchy', scheme: 'https' }],
  [
    'https://craftisian.com/dutchy/blogs',
    'user',
    { username: 'dutchy', host: 'craftisian.com', scheme: 'https' },
  ],
  [
    'https://cards.craftisian.com/dutchy',
    'user',
    { username: 'dutchy', host: 'cards.craftisian.com', scheme: 'https' },
  ],
  [
    'https://craftisian.com/feed/blogs/dutchy',
    'user',
    { username: 'dutchy', host: 'craftisian.com', scheme: 'https' },
  ],
  [
    'https://cards.craftisian.com/feed/blogs/dutchy',
    'user',
    { username: 'dutchy', host: 'cards.craftisian.com', scheme: 'https' },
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
  ['https://craftisian.com/', 'home', { scheme: 'https' }],
  ['https://cards.craftisian.com/', 'home', { host: 'cards.craftisian.com', scheme: 'https' }],
  [
    'https://craftisian.com/feed/posts',
    'home',
    { section: 'posts', host: 'craftisian.com', scheme: 'https' },
  ],
  [
    'https://cards.craftisian.com/entries',
    'blogs',
    { host: 'cards.craftisian.com', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://craftisian.com/dutchy/', 'user', { username: 'dutchy', scheme: 'https' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://cards.craftisian.com/feed/blogs/dutchy', 'https://craftisian.com/dutchy'],
  ['https://craftisian.com/feed/posts', 'https://craftisian.com/'],
  ['https://craftisian.com/feed/blogs', 'https://craftisian.com/entries'],
  ['https://craftisian.com/feed/projects', 'https://craftisian.com/projects'],
  ['https://craftisian.com/feed/topics', 'https://craftisian.com/forums'],
  ['https://craftisian.com/feed/questions', 'https://craftisian.com/questions'],
]

const edgePageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://craftisian.com/Dutchy', 'https://craftisian.com/dutchy'],
]

describe('craftisian', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(craftisian, [value, key, params], false)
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

    describe('edge spellings', () => {
      it.each(edgePageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainUrl(craftisian, [value, expected], true)
      })
    })
  })
})
