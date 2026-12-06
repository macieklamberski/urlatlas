import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { mastodon } from './mastodon.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://mastodon.social/@Gargron/116535232552529093/embed',
    'status',
    { scheme: 'https', host: 'mastodon.social', user: 'Gargron', id: '116535232552529093' },
  ],
  [
    'https://grapheneos.social/@GrapheneOS/113969399692663684',
    'status',
    { scheme: 'https', host: 'grapheneos.social', user: 'GrapheneOS', id: '113969399692663684' },
  ],
  [
    'https://mastodon.social/users/Gargron/statuses/116535232552529093/embed',
    'status',
    { scheme: 'https', host: 'mastodon.social', user: 'Gargron', id: '116535232552529093' },
  ],
  [
    'https://mastodon.social/users/Gargron/statuses/116535232552529093',
    'status',
    { scheme: 'https', host: 'mastodon.social', user: 'Gargron', id: '116535232552529093' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://mastodon.social/@Gargron/116535232552529093/embed/',
    'status',
    { scheme: 'https', host: 'mastodon.social', user: 'Gargron', id: '116535232552529093' },
  ],
  [
    'https://mastodon.social/@Gargron/116535232552529093/EMBED',
    'status',
    { scheme: 'https', host: 'mastodon.social', user: 'Gargron', id: '116535232552529093' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://mastodon.social/@Gargron',
  'https://mastodon.social/embed.js',
  'https://mastodon.social/@Gargron@mastodon.social/116535232552529093/embed',
  'https://mastodon.social/users/Gargron/statuses/116535232552529093/activity',
  'https://mastodon.social/x/users/Gargron/statuses/116535232552529093',
  'https://brunch.co.kr/@writer/12',
]

// A table on no hosts writes no main URL for a URL on any host, so the embed is built from what
// the URL reads.
const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://grapheneos.social/@GrapheneOS/113969399692663684',
    'https://grapheneos.social/@GrapheneOS/113969399692663684/embed',
  ],
  [
    'https://mastodon.social/users/Gargron/statuses/116535232552529093?utm_source=feed',
    'https://mastodon.social/@Gargron/116535232552529093/embed',
  ],
  [
    'http://chaos.social/@writer/109500123456789012/embed',
    'http://chaos.social/@writer/109500123456789012/embed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://mastodon.social/@Gargron/116535232552529093/embed',
    'https://mastodon.social/@Gargron/116535232552529093',
  ],
]

describe('mastodon', () => {
  const options = { isAnyHost: true }

  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(mastodon, [value, key, params], false, options)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(mastodon.readUrl(value, options)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should build %s as its embed', (value, expected) => {
    const read = mastodon.readUrl(value, options)

    expect(read && mastodon.buildUrl(read.key, read.values)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(mastodon.getPageUrl(value, options)).toBe(expected)
  })

  it('should not read an embed off any host', () => {
    const value = 'https://mastodon.social/@Gargron/116535232552529093/embed'

    expect(mastodon.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(mastodon, [value, key, params], true, options)
    })
  })
})
