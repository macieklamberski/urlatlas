import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { smeBlog } from './smeBlog.js'

const pageCases: Array<PageCase> = [
  ['https://blog.sme.sk/alice', 'blog', { username: 'alice' }],
  ['https://blog.sme.sk/bob/', 'blog', { username: 'bob' }],
  [
    'https://blog.sme.sk/alice/cestovanie/nove-zazitky-mestskeho-chlapca-z-rakuskeho-gazdovstva-4-4',
    'blog',
    {
      username: 'alice',
    },
  ],
  ['https://blog.sme.sk/', 'home', {}],
  ['http://blog.sme.sk/', 'home', {}],
  ['http://blog.sme.sk/alice', 'blog', { username: 'alice' }],
  ['https://blog.sme.sk/rss', 'home', {}],
  ['https://blog.sme.sk/alice/rss', 'blog', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://www.sme.sk/',
  'https://example.com/alice',
  'https://example.com/',
]

describe('smeBlog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(smeBlog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(smeBlog.readUrl(value)).toBeUndefined()
  })
})
