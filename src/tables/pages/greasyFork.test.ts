import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { greasyFork } from './greasyFork.js'

const pageCases: Array<PageCase> = [
  [
    'https://greasyfork.org/en/users/1-jasonbarnabe',
    'user',
    { scheme: 'https', host: 'greasyfork.org', locale: 'en', userId: '1', name: 'jasonbarnabe' },
  ],
  [
    'https://greasyfork.org/zh-CN/users/1076667-schimon',
    'user',
    {
      scheme: 'https',
      host: 'greasyfork.org',
      locale: 'zh-CN',
      userId: '1076667',
      name: 'schimon',
    },
  ],
  [
    'https://greasyfork.org/en/users/1',
    'user',
    { scheme: 'https', host: 'greasyfork.org', locale: 'en', userId: '1' },
  ],
  [
    'https://sleazyfork.org/users/989635-canaan-hs',
    'user',
    { scheme: 'https', host: 'sleazyfork.org', userId: '989635', name: 'canaan-hs' },
  ],
  [
    'https://greasyfork.org/en/scripts/6261-rss-atom-feed-subscribe-button-generator/feedback',
    'script',
    {
      scheme: 'https',
      host: 'greasyfork.org',
      locale: 'en',
      scriptId: '6261',
      slug: 'rss-atom-feed-subscribe-button-generator',
    },
  ],
  [
    'https://greasyfork.org/scripts/6261',
    'script',
    { scheme: 'https', host: 'greasyfork.org', scriptId: '6261' },
  ],
  [
    'https://greasyfork.org/en/users/sign_in',
    'home',
    { scheme: 'https', host: 'greasyfork.org', locale: 'en' },
  ],
  [
    'https://greasyfork.org/de/scripts?sort=updated',
    'home',
    { scheme: 'https', host: 'greasyfork.org', locale: 'de' },
  ],
  ['https://greasyfork.org/', 'home', { scheme: 'https', host: 'greasyfork.org' }],
  [
    'https://greasyfork.org/es-419/users/1-jasonbarnabe',
    'user',
    {
      scheme: 'https',
      host: 'greasyfork.org',
      locale: 'es-419',
      userId: '1',
      name: 'jasonbarnabe',
    },
  ],
  [
    'http://greasyfork.org/users/1-jasonbarnabe',
    'user',
    { scheme: 'http', host: 'greasyfork.org', userId: '1', name: 'jasonbarnabe' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://greasyfork.org/en/Users/1-jasonbarnabe',
    'user',
    { host: 'greasyfork.org', locale: 'en', userId: '1', name: 'jasonbarnabe', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/en/users/1-jasonbarnabe',
  'https://api.greasyfork.org/en/scripts.atom?by=1',
]

describe('greasyFork', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(greasyFork, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(greasyFork.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://greasyfork.org/en/Users/1-jasonbarnabe'
    const page = greasyFork.readUrl(value)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(greasyFork, [value, key, params], true)
    })
  })
})
