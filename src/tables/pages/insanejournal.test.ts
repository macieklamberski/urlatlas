import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { insanejournal } from './insanejournal.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.insanejournal.com/',
    'journal',
    { host: 'example.insanejournal.com', scheme: 'https' },
  ],
  ['https://www.insanejournal.com/users/jane', 'pathJournal', { journal: 'jane' }],
  [
    'https://www.insanejournal.com/users/jane/tag/books',
    'pathJournal',
    { journal: 'jane', tag: 'books' },
  ],
  ['https://asylums.insanejournal.com/club/tag/books', 'asylum', { asylum: 'club', tag: 'books' }],
  ['https://www.insanejournal.com/asylum/club', 'asylum', { asylum: 'club' }],
  [
    'https://www.insanejournal.com/~jane/tag/books',
    'pathJournal',
    { journal: 'jane', tag: 'books' },
  ],
  [
    'https://www.insanejournal.com/asylum/club/tag/books',
    'asylum',
    { asylum: 'club', tag: 'books' },
  ],
  ['https://asylums.insanejournal.com/club', 'asylum', { asylum: 'club' }],
  ['https://feeds.insanejournal.com/news', 'syndicated', { journal: 'news' }],
  ['https://users.insanejournal.com/_alice_/', 'usersJournal', { journal: '_alice_' }],
  [
    'https://users.insanejournal.com/_alice_/tag/books',
    'usersJournal',
    { journal: '_alice_', tag: 'books' },
  ],
  [
    'https://alice.insanejournal.com',
    'journal',
    { host: 'alice.insanejournal.com', scheme: 'https' },
  ],
  [
    'https://anything.insanejournal.com/post',
    'journal',
    { host: 'anything.insanejournal.com', scheme: 'https' },
  ],
  ['https://www.insanejournal.com/users/bob', 'pathJournal', { journal: 'bob' }],
  ['https://www.insanejournal.com/~bob', 'pathJournal', { journal: 'bob' }],
  ['https://www.insanejournal.com/asylum/carol', 'asylum', { asylum: 'carol' }],
  ['https://www.insanejournal.com/community/carol', 'asylum', { asylum: 'carol' }],
  ['https://asylums.insanejournal.com/carol', 'asylum', { asylum: 'carol' }],
  ['https://feeds.insanejournal.com/example_feed', 'syndicated', { journal: 'example_feed' }],
  ['https://users.insanejournal.com/_bob_/', 'usersJournal', { journal: '_bob_' }],
  ['https://www.insanejournal.com/users/a%20b', 'pathJournal', { journal: 'a b' }],
  [
    'https://alice.insanejournal.com/123456.html',
    'journal',
    { host: 'alice.insanejournal.com', scheme: 'https' },
  ],
  [
    'https://alice.insanejournal.com/tag/photography',
    'journal',
    { host: 'alice.insanejournal.com', tag: 'photography', scheme: 'https' },
  ],
  [
    'https://www.insanejournal.com/users/alice/tag/photography',
    'pathJournal',
    { journal: 'alice', tag: 'photography' },
  ],
  [
    'https://alice.insanejournal.com/tag/caf%C3%A9',
    'journal',
    { host: 'alice.insanejournal.com', tag: 'café', scheme: 'https' },
  ],
  ['http://asylums.insanejournal.com/carol', 'asylum', { asylum: 'carol' }],
  ['http://feeds.insanejournal.com/example_feed', 'syndicated', { journal: 'example_feed' }],
  [
    'http://alice.insanejournal.com/',
    'journal',
    { host: 'alice.insanejournal.com', scheme: 'http' },
  ],
  [
    'https://alice.insanejournal.com/data/rss',
    'journal',
    { host: 'alice.insanejournal.com', scheme: 'https' },
  ],
  [
    'https://users.insanejournal.com/_alice_/data/atom?tag=dvd+sets',
    'usersJournal',
    { journal: '_alice_' },
  ],
  ['https://asylums.insanejournal.com/data/rss', 'asylum', { asylum: 'data' }],
  ['https://feeds.insanejournal.com/data/rss', 'syndicated', { journal: 'data' }],
  ['https://asylums.insanejournal.com/07example/data/userpics', 'asylum', { asylum: '07example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://insanejournal.com/users/bob', 'pathJournal', { journal: 'bob' }],
  ['https://www.insanejournal.com/Users/bob', 'pathJournal', { journal: 'bob' }],
  ['https://www.insanejournal.com/Asylum/carol', 'asylum', { asylum: 'carol' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.insanejournal.com',
  'https://users.insanejournal.com/',
  'https://users.insanejournal.com/robots.txt',
  'https://www.insanejournal.com/',
  'https://www.insanejournal.com/users/robots.txt',
  'https://www.insanejournal.com/asylum/robots.txt',
  'https://asylums.insanejournal.com/robots.txt',
  'https://feeds.insanejournal.com/robots.txt',
  'https://example.com/',
  'https://www.insanejournal.com',
  'https://asylums.insanejournal.com',
  'https://feeds.insanejournal.com',
  'https://insanejournal.com',
  'https://example.com',
  'https://www.insanejournal.com/~..',
  'https://www.insanejournal.com/random',
  'https://asylums.insanejournal.com/',
  'https://feeds.insanejournal.com/',
]

describe('insanejournal', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(insanejournal, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(insanejournal.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.insanejournal.com/Users/jane'
    const page = insanejournal.readUrl(value)

    expect(page?.key).toBe('pathJournal')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(insanejournal, [value, key, params], true)
    })
  })
})
