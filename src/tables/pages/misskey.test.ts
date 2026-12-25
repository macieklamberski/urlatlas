import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { misskey } from './misskey.js'

const pageCases: Array<PageCase> = [
  [
    'https://misskey.io/@alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice/notes',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice@mastodon.social',
    'profile',
    { username: 'alice@mastodon.social', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@first.last@mastodon.social',
    'profile',
    { username: 'first.last@mastodon.social', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice.rss',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice.json',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice.html',
    'profile',
    { username: 'alice.html', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice.atom',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://misskey.io/@alice.ATOM',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://misskey.io/explore',
  'https://misskey.io/',
  'https://misskey.io/@',
  'https://misskey.io/notes/@alice',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/@alice.atom', 'https://example.org/@alice'],
  ['https://example.org/@alice.rss', 'https://example.org/@alice'],
  ['https://example.org/@alice.json', 'https://example.org/@alice'],
]

describe('misskey', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(misskey.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(misskey, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(misskey.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://misskey.io/@alice.ATOM'
    const options = { isAnyHost: true }
    const page = misskey.readUrl(value, options)

    expect(page?.key).toBe('profile')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(misskey, [value, key, params], true, { base: [] })
      },
    )
  })
})
