import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { duckWebcomics } from './duckWebcomics.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.theduckwebcomics.com/Alice_Tales/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'https' },
  ],
  [
    'https://www.theduckwebcomics.com/Alice_Tales/1234567/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'https' },
  ],
  [
    'https://theduckwebcomics.com/Alice_Tales',
    'comic',
    { host: 'theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'https' },
  ],
  [
    'https://www.theduckwebcomics.com/AlIcE/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'AlIcE', scheme: 'https' },
  ],
  [
    'https://theduckwebcomics.com/Alice_Tales/1234567/',
    'comic',
    { host: 'theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'https' },
  ],
  [
    'http://www.theduckwebcomics.com/Alice_Tales/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'http' },
  ],
  [
    'https://www.theduckwebcomics.com/alice_tales/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'alice_tales', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.theduckwebcomics.com/favicon.ico',
  'https://www.theduckwebcomics.com/',
  'https://example.com/Alice_Tales/',
]

describe('duckWebcomics', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(duckWebcomics, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(duckWebcomics.readUrl(value)).toBeUndefined()
  })
})
