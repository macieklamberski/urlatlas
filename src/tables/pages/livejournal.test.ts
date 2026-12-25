import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { livejournal } from './livejournal.js'

const pageCases: Array<PageCase> = [
  ['https://www.livejournal.com/users/alice/', 'journal', { scheme: 'https', journal: 'alice' }],
  [
    'https://www.livejournal.com/~alice/12345.html',
    'journal',
    { scheme: 'https', journal: 'alice' },
  ],
  [
    'https://www.livejournal.com/users/alice/tag/film%20noir',
    'tag',
    { scheme: 'https', journal: 'alice', tag: 'film noir' },
  ],
  [
    'https://www.livejournal.com/~alice/tag/film',
    'tag',
    { scheme: 'https', journal: 'alice', tag: 'film' },
  ],
  ['https://users.livejournal.com/-alice-/', 'journal', { scheme: 'https', journal: '-alice-' }],
  [
    'https://users.livejournal.com/-alice-/tag/film',
    'tag',
    { scheme: 'https', journal: '-alice-', tag: 'film' },
  ],
  [
    'http://community.livejournal.com/ru_lj/123.html',
    'journal',
    { scheme: 'http', journal: 'ru_lj' },
  ],
  [
    'https://community.livejournal.com/ru_lj/tag/news',
    'tag',
    { scheme: 'https', journal: 'ru_lj', tag: 'news' },
  ],
  ['https://alice.livejournal.com/', 'journal', { scheme: 'https', host: 'alice.livejournal.com' }],
  [
    'https://static.livejournal.com/',
    'journal',
    { scheme: 'https', host: 'static.livejournal.com' },
  ],
  [
    'http://foo-bar.livejournal.com/',
    'journal',
    { scheme: 'http', host: 'foo-bar.livejournal.com' },
  ],
  [
    'https://alice.livejournal.com/12345.html',
    'journal',
    { scheme: 'https', host: 'alice.livejournal.com' },
  ],
  [
    'https://alice.livejournal.com/tag/film',
    'tag',
    { scheme: 'https', host: 'alice.livejournal.com', tag: 'film' },
  ],
  [
    'https://www.livejournal.com/users/john%20smith/',
    'journal',
    { journal: 'john smith', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.livejournal.com/',
  'https://www.livejournal.com/users/robots.txt',
  'https://www.livejournal.com/',
  'https://www.livejournal.com/media',
  'https://m.livejournal.com/read/user/alice',
  'https://syndicated.livejournal.com/feed/',
  'https://ic.pics.livejournal.com/alice/12345/original.jpg',
  'https://livejournal.com/',
  'https://users.livejournal.com',
  'https://users.livejournal.com/',
  'https://users.livejournal.com/robots.txt',
  'https://community.livejournal.com',
  'https://example.com/users/alice/',
  'not-a-url',
  'https://www.livejournal.com/~..',
]

describe('livejournal', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.livejournal.com/Users/alice'
    const page = livejournal.readUrl(value)

    expect(page?.key).toBe('journal')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(livejournal, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(livejournal.readUrl(value)).toBeUndefined()
  })
})
