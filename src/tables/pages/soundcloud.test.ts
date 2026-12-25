import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { soundcloud } from './soundcloud.js'

const pageCases: Array<PageCase> = [
  [
    'https://soundcloud.com/alice',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://www.soundcloud.com/alice',
    'user',
    { host: 'www.soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://m.soundcloud.com/alice',
    'user',
    { host: 'm.soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/tracks',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/likes',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/first-song',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/sets/summer',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/sets/example',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://soundcloud.com',
  'https://soundcloud.com/robots.txt',
  'https://soundcloud.com/%40alice',
  'https://example.com/alice',
]

describe('soundcloud', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(soundcloud, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(soundcloud.readUrl(value)).toBeUndefined()
  })
})
