import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { shinobi } from './shinobi.js'

const pageCases: Array<PageCase> = [
  ['https://example.blog.shinobi.jp/', 'blog', { blog: 'example' }],
  ['http://another.blog.shinobi.jp/Entry/1/', 'blog', { blog: 'another' }],
  ['https://blog.shinobi.jp/', 'portal', { scheme: 'https', host: 'blog.shinobi.jp' }],
  ['https://www.blog.shinobi.jp/', 'portal', { scheme: 'https', host: 'www.blog.shinobi.jp' }],
  [
    'https://www.example.blog.shinobi.jp/',
    'portal',
    { scheme: 'https', host: 'www.example.blog.shinobi.jp' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.3rin.net/']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.3rin.net/admin/img/blogheader_logo.png',
    'banner',
    { scheme: 'https', host: 'example.3rin.net' },
  ],
  [
    'https://example.blog.shinobi.jp/admin/img/blogheader_logo.png',
    'banner',
    { scheme: 'https', host: 'example.blog.shinobi.jp' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.3rin.net/Admin/img/BlogHeader_Logo.png',
    'banner',
    { scheme: 'https', host: 'example.3rin.net' },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.3rin.net/img/blogheader_logo.png',
  'https://example.3rin.net/admin/img/blogheader_logo.png/x',
]

describe('shinobi', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(shinobi, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(shinobi.readUrl(value)).toBeUndefined()
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(shinobi, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedAnyHostPageValues)('should return undefined for %s on any host', (value) => {
    const options = { isAnyHost: true }

    expect(shinobi.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(shinobi, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
