import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { firstory } from './firstory.js'

const pageCases: Array<PageCase> = [
  ['https://open.firstory.me/user/example', 'show', { host: 'open.firstory.me', scheme: 'https' }],
  [
    'https://open.firstory.fm/story/cmabcdefgh0123456789klmno',
    'show',
    { host: 'open.firstory.fm', scheme: 'https' },
  ],
  ['https://open.firstory.fm/browse', 'show', { host: 'open.firstory.fm', scheme: 'https' }],
  ['https://example.firstory.cc/', 'show', { host: 'example.firstory.cc', scheme: 'https' }],
  [
    'https://example.firstory.cc/episodes/cmabcdefgh0123456789klmno',
    'show',
    { host: 'example.firstory.cc', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://firstory.cc/',
  'https://www.firstory.cc/',
  'https://a.example.firstory.cc/',
  'https://firstory.me/',
  'https://www.open.firstory.me/user/example',
  'https://example.com/user/example',
]

describe('firstory', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(firstory, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(firstory.readUrl(value)).toBeUndefined()
  })
})
