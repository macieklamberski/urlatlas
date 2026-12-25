import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { pinterest } from './pinterest.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.pinterest.com/nasa',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://pinterest.com/nasa',
    'user',
    { host: 'pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/pins',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/boards',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/_saved',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/_created',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/followers',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/following',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/Pins',
    'board',
    { host: 'www.pinterest.com', username: 'nasa', board: 'Pins', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/mars',
    'board',
    { host: 'www.pinterest.com', username: 'nasa', board: 'mars', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/space-exploration/',
    'board',
    { host: 'www.pinterest.com', username: 'nasa', board: 'space-exploration', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/mars/rovers',
    'board',
    {
      host: 'www.pinterest.com',
      username: 'nasa',
      board: 'mars',
      scheme: 'https',
    },
  ],
  [
    'http://www.pinterest.com/nasa',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.pinterest.com/nasa/',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://uk.pinterest.com/nasa/',
    'user',
    { host: 'uk.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://pinterest.ai/nasa',
  'https://help.pinterest.com/nasa/',
  'https://www.pinterest.com/',
  'https://pin.it/abc123',
  'https://www.pinterest.com/robots.txt',
  'https://example.com/pinterest',
  'https://uk.pinterest.de/nasa/',
  'https://pinterest.co.uk.example.com/nasa/',
]

const countryHosts: Array<string> = [
  'www.pinterest.at',
  'www.pinterest.be',
  'www.pinterest.ca',
  'www.pinterest.ch',
  'www.pinterest.cl',
  'www.pinterest.co',
  'www.pinterest.co.at',
  'www.pinterest.co.in',
  'www.pinterest.co.kr',
  'www.pinterest.co.nz',
  'www.pinterest.co.uk',
  'www.pinterest.com.au',
  'www.pinterest.com.bo',
  'www.pinterest.com.ec',
  'www.pinterest.com.mx',
  'www.pinterest.com.pe',
  'www.pinterest.com.py',
  'www.pinterest.com.uy',
  'www.pinterest.com.vn',
  'www.pinterest.de',
  'www.pinterest.dk',
  'www.pinterest.ec',
  'www.pinterest.es',
  'www.pinterest.fr',
  'www.pinterest.hu',
  'www.pinterest.id',
  'www.pinterest.ie',
  'www.pinterest.in',
  'www.pinterest.info',
  'www.pinterest.it',
  'www.pinterest.jp',
  'www.pinterest.kr',
  'www.pinterest.mx',
  'www.pinterest.nl',
  'www.pinterest.nz',
  'www.pinterest.pe',
  'www.pinterest.ph',
  'www.pinterest.pt',
  'www.pinterest.ru',
  'www.pinterest.se',
  'www.pinterest.th',
  'www.pinterest.tw',
  'www.pinterest.uk',
  'www.pinterest.vn',
  'pinterest.de',
  'pinterest.co.uk',
]

const feedPageCases: Array<PageCase> = [
  [
    'https://www.pinterest.com/alice/feed.rss',
    'user',
    {
      host: 'www.pinterest.com',
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://www.pinterest.com/alice/recipes.rss',
    'board',
    {
      host: 'www.pinterest.com',
      username: 'alice',
      board: 'recipes',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.pinterest.com/alice/feed.rss', 'https://www.pinterest.com/alice'],
  ['https://www.pinterest.com/alice/recipes.rss', 'https://www.pinterest.com/alice/recipes'],
]

describe('pinterest', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(pinterest, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(pinterest, [value, expected], false)
  })

  it.each(countryHosts)('should read a profile on %s', (host) => {
    const value = `https://${host}/nasa`

    expectRead(pinterest, [value, 'user', { host, username: 'nasa', scheme: 'https' }], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(pinterest, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(pinterest.readUrl(value)).toBeUndefined()
  })

  it('should build the profile, not a tab, for a user', () => {
    const value = {
      scheme: 'https',
      host: 'www.pinterest.com',
      username: 'alice',
    }
    const expected = 'https://www.pinterest.com/alice'

    expect(pinterest.buildUrl('user', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(pinterest, [value, key, params], true)
    })
  })
})
