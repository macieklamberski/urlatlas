import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { weblogLol } from './weblogLol.js'

const pageCases: Array<PageCase> = [
  ['https://example.weblog.lol/', 'blog', { host: 'example.weblog.lol', scheme: 'https' }],
  ['https://alice.weblog.lol', 'blog', { host: 'alice.weblog.lol', scheme: 'https' }],
  [
    'https://alice.weblog.lol/some-article-slug',
    'blog',
    { host: 'alice.weblog.lol', scheme: 'https' },
  ],
  ['http://alice.weblog.lol/', 'blog', { host: 'alice.weblog.lol', scheme: 'http' }],
  ['https://alice.weblog.lol/rss.xml', 'blog', { host: 'alice.weblog.lol', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.weblog.lol',
  'https://weblog.lol',
  'https://www.weblog.lol',
  'https://example.com',
]

describe('weblogLol', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(weblogLol, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(weblogLol.readUrl(value)).toBeUndefined()
  })
})
