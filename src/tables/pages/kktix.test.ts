import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { kktix } from './kktix.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.kktix.cc/',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'https' },
  ],
  [
    'https://example.kktix.cc/events/a1b2c3d4',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'https' },
  ],
  [
    'https://EXAMPLE.kktix.cc/',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'https' },
  ],
  [
    'http://example.kktix.cc/',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'http' },
  ],
  [
    'https://example.kktix.cc/events.atom?locale=ja',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'https' },
  ],
  [
    'https://example.kktix.cc/events.atom',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.kktix.cc/',
  'https://kktix.cc/',
  'https://a.example.kktix.cc/',
  'https://example.com/',
]

describe('kktix', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(kktix, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(kktix.readUrl(value)).toBeUndefined()
  })
})
