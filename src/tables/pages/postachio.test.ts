import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { postachio } from './postachio.js'

const pageCases: Array<PageCase> = [
  [
    'https://alice.postach.io/',
    'site',
    { subdomain: 'alice', domain: 'postach.io', scheme: 'https' },
  ],
  [
    'https://alice.postach.io/2024/01/post',
    'site',
    { subdomain: 'alice', domain: 'postach.io', scheme: 'https' },
  ],
  [
    'http://alice.postach.io/',
    'site',
    { subdomain: 'alice', domain: 'postach.io', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.postach.io/',
  'https://postach.io/',
  'https://www.postach.io/',
  'https://a.b.postach.io/',
  'https://example.com/',
]

describe('postachio', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(postachio, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(postachio.readUrl(value)).toBeUndefined()
  })
})
