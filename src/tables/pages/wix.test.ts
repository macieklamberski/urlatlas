import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wix } from './wix.js'

const pageCases: Array<PageCase> = [
  [
    'https://alice.wixsite.com/mysite',
    'freeSite',
    { scheme: 'https', account: 'alice', domain: 'wixsite.com', site: 'mysite' },
  ],
  [
    'https://alice.wixsite.com/mysite/blog',
    'freeSite',
    { scheme: 'https', account: 'alice', domain: 'wixsite.com', site: 'mysite' },
  ],
  [
    'https://alice.wixstudio.com/mysite/blog',
    'freeSite',
    { scheme: 'https', account: 'alice', domain: 'wixstudio.com', site: 'mysite' },
  ],
  [
    'http://account.wixsite.com/mysite/post/hello',
    'freeSite',
    { scheme: 'http', account: 'account', domain: 'wixsite.com', site: 'mysite' },
  ],
  ['https://static.parastorage.com/services/app.js', 'asset', { scheme: 'https' }],
  ['http://static.parastorage.com/services/app.js', 'asset', { scheme: 'http' }],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/post/a-post', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://www.example.com/blog', 'site', { scheme: 'https', host: 'www.example.com' }],
  ['http://www.example.com/post/a-post', 'site', { scheme: 'http', host: 'www.example.com' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.wixstudio.com/mysite/blog',
  'https://www.alice.wixsite.com/mysite/blog',
  'https://alice.wixsite.com/',
  'https://wixsite.com/mysite/blog',
  'https://www.wixsite.com/mysite/blog',
  'https://a.alice.wixsite.com/mysite/blog',
  'https://www.example.com/blog',
  'https://cdn.parastorage.com/services/app.js',
]

describe('wix', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(wix, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(wix.readUrl(value)).toBeUndefined()
  })

  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(wix, [value, key, params], false, { isAnyHost: true })
  })

  it('should return undefined for an account host on any host', () => {
    const value = 'https://alice.wixsite.com/'
    const options = { isAnyHost: true }

    expect(wix.readUrl(value, options)).toBeUndefined()
  })
})
