import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { mastodon } from './mastodon.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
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

const refusedPlayerValues: Array<string> = [
  'https://mastodon.social/@Gargron',
  'https://mastodon.social/embed.js',
  'https://mastodon.social/@Gargron@mastodon.social/116535232552529093/embed',
  'https://mastodon.social/users/Gargron/statuses/116535232552529093/activity',
  'https://mastodon.social/x/users/Gargron/statuses/116535232552529093',
  'https://brunch.co.kr/@writer/12',
]

// A table on no hosts writes no main URL for a URL on any host, so the player is built from what
// the URL reads.
const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

describe('mastodon', () => {
  const options = { isAnyHost: true }

  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(mastodon, [value, key, params], false, options)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(mastodon.readUrl(value, options)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should build %s as its player', (value, expected) => {
    const read = mastodon.readUrl(value, options)

    expect(read && mastodon.buildUrl(read.key, read.values)).toBe(expected)
  })

  it('should not read a player off any host', () => {
    const value = 'https://mastodon.social/@Gargron/116535232552529093/embed'

    expect(mastodon.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(mastodon, [value, key, params], true, options)
    })
  })
})
