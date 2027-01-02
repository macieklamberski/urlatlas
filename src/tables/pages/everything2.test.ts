import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { everything2 } from './everything2.js'

const pageCases: Array<PageCase> = [
  ['https://everything2.com/', 'home', {}],
  ['https://everything2.com/user/etouffee', 'user', { user: 'etouffee' }],
  ['https://everything2.com/user/40+Watt', 'user', { user: '40 Watt' }],
  [
    'https://everything2.com/user/etouffee/writeups/Naples',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=40+Watt',
    'user',
    { host: 'everything2.com', user: '40 Watt' },
  ],
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?node=New+Writeups+Atom+Feed&type=ticker&foruser=etouffee',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/?node=New+Writeups+Atom+Feed&type=ticker&foruser=etouffee',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/index.pl?node=New+Writeups+Atom+Feed&type=ticker&foruser=etouffee',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/title/New+Writeups+Atom+Feed?foruser=etouffee',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed?foruser=etouffee',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/?node=Cool+Archive+Atom+Feed&type=ticker&foruser=etouffee',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/index.pl?node=Cool+Archive+Atom+Feed&type=ticker&foruser=etouffee',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/title/Cool+Archive+Atom+Feed?foruser=etouffee',
    'user',
    { host: 'everything2.com', user: 'etouffee' },
  ],
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed',
    'home',
    { host: 'everything2.com' },
  ],
  [
    'https://everything2.com/?node=New+Writeups+Atom+Feed&type=ticker',
    'home',
    { host: 'everything2.com' },
  ],
  ['https://everything2.com/title/New+Writeups+Atom+Feed', 'home', { host: 'everything2.com' }],
  [
    'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed',
    'home',
    { host: 'everything2.com' },
  ],
  [
    'https://everything2.com/?node=Cool+Archive+Atom+Feed&type=ticker',
    'home',
    { host: 'everything2.com' },
  ],
  ['https://everything2.com/title/Cool+Archive+Atom+Feed', 'home', { host: 'everything2.com' }],
  ['https://m.everything2.com/', 'home', { host: 'm.everything2.com' }],
  [
    'https://m.everything2.com/user/etouffee',
    'user',
    { host: 'm.everything2.com', user: 'etouffee' },
  ],
  ['https://everything2.org/user/etouffee', 'user', { host: 'everything2.org', user: 'etouffee' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.everything2.com/user/etouffee', 'user', { user: 'etouffee' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://everything2.com/user/etouffee/writeups/Naples',
    'https://everything2.com/user/etouffee',
  ],
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=40+Watt',
    'https://everything2.com/user/40%20Watt',
  ],
  ['https://everything2.com/node/ticker/New+Writeups+Atom+Feed', 'https://everything2.com/'],
  ['https://m.everything2.com/user/etouffee', 'https://everything2.com/user/etouffee'],
]

describe('everything2', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(everything2, [value, key, params], false)
  })

  it('should return undefined for a node', () => {
    const value = 'https://everything2.com/title/Naples'

    expect(everything2.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(everything2, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(everything2.getMainUrl(value)).toBe(expected)
  })
})
