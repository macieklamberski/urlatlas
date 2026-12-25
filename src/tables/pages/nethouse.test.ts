import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { nethouse } from './nethouse.js'

const pageCases: Array<PageCase> = [
  [
    'https://geography.nethouse.ru/',
    'site',
    { site: 'geography', domain: 'nethouse.ru', scheme: 'https' },
  ],
  [
    'https://alice.nethouse.ru/articles',
    'site',
    { site: 'alice', domain: 'nethouse.ru', scheme: 'https' },
  ],
  ['https://bob.nethouse.me/', 'site', { site: 'bob', domain: 'nethouse.me', scheme: 'https' }],
  ['http://alice.nethouse.ru/', 'site', { site: 'alice', domain: 'nethouse.ru', scheme: 'http' }],
  ['https://www.nethouse.ru/', 'platform', { host: 'www.nethouse.ru', scheme: 'https' }],
  ['https://www.nethouse.me/', 'platform', { host: 'www.nethouse.me', scheme: 'https' }],
  [
    'https://www.geography.nethouse.ru/',
    'platform',
    { host: 'www.geography.nethouse.ru', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = ['https://nethouse.ru/', 'https://example.com/']

describe('nethouse', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(nethouse, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(nethouse.readUrl(value)).toBeUndefined()
  })
})
