import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { noticeable } from './noticeable.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.noticeable.news/labels/bug-fix',
    'label',
    { newspage: 'example', domain: 'noticeable.news', label: 'bug-fix', scheme: 'https' },
  ],
  [
    'https://example.noticeable.news/',
    'newspage',
    { newspage: 'example', domain: 'noticeable.news', scheme: 'https' },
  ],
  [
    'https://example.noticeable.news/publications/a-post',
    'newspage',
    {
      newspage: 'example',
      domain: 'noticeable.news',
      scheme: 'https',
    },
  ],
  [
    'https://example.noticeable.news/labels/api,bug-fix',
    'newspage',
    { newspage: 'example', domain: 'noticeable.news', scheme: 'https' },
  ],
  [
    'https://example.noticeable.news/labels/',
    'newspage',
    { newspage: 'example', domain: 'noticeable.news', scheme: 'https' },
  ],
  ['https://noticeable.news/', 'platform', { host: 'noticeable.news', scheme: 'https' }],
  ['https://www.noticeable.news/', 'platform', { host: 'www.noticeable.news', scheme: 'https' }],
  [
    'https://news.example.noticeable.news/',
    'platform',
    { host: 'news.example.noticeable.news', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.noticeable.news/labels/bug-fix/',
    'label',
    { newspage: 'example', domain: 'noticeable.news', label: 'bug-fix', scheme: 'https' },
  ],
  [
    'https://example.noticeable.news/Labels/bug-fix',
    'label',
    { newspage: 'example', domain: 'noticeable.news', label: 'bug-fix', scheme: 'https' },
  ],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://changelog.example.com/',
    'newspage',
    { scheme: 'https', host: 'changelog.example.com' },
  ],
  [
    'https://changelog.example.com/labels/bug-fix',
    'label',
    { label: 'bug-fix', scheme: 'https', host: 'changelog.example.com' },
  ],
  [
    'https://changelog.example.com/labels/api,bug-fix',
    'newspage',
    { scheme: 'https', host: 'changelog.example.com' },
  ],
]

const refusedPageValues: Array<string> = ['https://changelog.example.com/']

describe('noticeable', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(noticeable, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(noticeable.readUrl(value)).toBeUndefined()
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(noticeable, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.noticeable.news/Labels/bug-fix'
    const page = noticeable.readUrl(value)

    expect(page?.key).toBe('label')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(noticeable, [value, key, params], true)
    })
  })
})
