import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { gcsWeb } from './gcsWeb.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.gcs-web.com/news-releases',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
  ['https://gcs-web.com/', 'platform', { scheme: 'https' }],
  ['https://example.gcs-web.com/', 'site', { host: 'example.gcs-web.com', scheme: 'https' }],
  [
    'http://example.gcs-web.com/news-releases',
    'site',
    { host: 'example.gcs-web.com', scheme: 'http' },
  ],
  [
    'https://example.gcs-web.com/rss/news-releases.xml',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
  [
    'https://example.gcs-web.com/rss/sec-filings.xml?items=15&sub_group=4',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
  [
    'https://example.gcs-web.com/rss/news-releases.xml?category=Corporate%2FFinancial',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
  [
    'https://example.gcs-web.com/rss/news-releases.xml?items=15',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.gcs-web.com/', 'platform', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example.gcs-web.com/',
  'https://investors.example.com/news',
  'https://example.com/',
  'https://investors.example.com/',
  'https://blog.example.org/2024/post',
  'https://www.example.com/investors/',
]

const rootPageCases: Array<PageCase> = [
  [
    'https://investors.example.com/sites/g/files/knoqqb12345/files/css/css_abc.css',
    'asset',
    { bucket: 'knoqqb12345', scheme: 'https', host: 'investors.example.com' },
  ],
  [
    'https://www.investors.example.com/sites/g/files/knoqqb12345/files/logo.png',
    'asset',
    { bucket: 'knoqqb12345', scheme: 'https', host: 'www.investors.example.com' },
  ],
]

const refusedRootPageValues: Array<string> = [
  'https://investors.example.com/sites/g/files/example/files/logo.png',
  'https://investors.example.com/news',
]

describe('gcsWeb', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(gcsWeb, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(gcsWeb.readUrl(value)).toBeUndefined()
  })

  it.each(rootPageCases)('should read %s as the %s page under its base', (value, key, params) => {
    expectRead(gcsWeb, [value, key, params], false, { base: [] })
  })

  it.each(refusedRootPageValues)('should return undefined for %s under its base', (value) => {
    const options = { base: [] }

    expect(gcsWeb.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'https://investors.example.com/Sites/g/files/knoqqb12345/files/css/css_abc.css'
    const options = { isAnyHost: true }
    const page = gcsWeb.readUrl(value, options)

    expect(page?.key).toBe('asset')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({
      bucket: 'knoqqb12345',
      scheme: 'https',
      host: 'investors.example.com',
    })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(gcsWeb, [value, key, params], true)
    })
  })
})
