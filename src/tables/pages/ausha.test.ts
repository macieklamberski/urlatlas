import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ausha } from './ausha.js'

const pageCases: Array<PageCase> = [
  [
    'https://podcast.ausha.co/my-show',
    'show',
    { host: 'podcast.ausha.co', show: 'my-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/my-show',
    'show',
    { host: 'smartlink.ausha.co', show: 'my-show', scheme: 'https' },
  ],
  [
    'https://podcast.ausha.co/example-show',
    'show',
    { host: 'podcast.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://podcast.ausha.co/example-show/example-episode',
    'show',
    { host: 'podcast.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/example-show',
    'show',
    { host: 'smartlink.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/example-show/example-episode',
    'show',
    {
      host: 'smartlink.ausha.co',
      show: 'example-show',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://podcast.ausha.co/',
  'https://example.com/my-show',
  'https://www.ausha.co/example-show',
  'https://example.com/example-show',
  'https://example.com/',
]

describe('ausha', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(ausha, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(ausha.readUrl(value)).toBeUndefined()
  })
})
