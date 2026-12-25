import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bing } from './bing.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.bing.com/search?q=feedscout&form=QBLH',
    'search',
    { host: 'www.bing.com', query: 'feedscout', scheme: 'https' },
  ],
  [
    'https://bing.com/search?q=feedscout',
    'search',
    { host: 'bing.com', query: 'feedscout', scheme: 'https' },
  ],
  [
    'https://www.bing.com/search?q=site%3Agithub.io+rss',
    'search',
    { host: 'www.bing.com', query: 'site:github.io rss', scheme: 'https' },
  ],
  [
    'https://www.bing.com/news/search?q=rss&FORM=HDRSC6',
    'news',
    { host: 'www.bing.com', query: 'rss', scheme: 'https' },
  ],
  [
    'https://www.bing.com/search?q=feedscout',
    'search',
    { host: 'www.bing.com', query: 'feedscout', scheme: 'https' },
  ],
  [
    'https://www.bing.com/search?q=site%3Agithub.io+c%2B%2B',
    'search',
    { host: 'www.bing.com', query: 'site:github.io c++', scheme: 'https' },
  ],
  [
    'https://cn.bing.com/news/search?q=rss',
    'news',
    { host: 'cn.bing.com', query: 'rss', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.bing.com/Search?q=feedscout',
    'search',
    { host: 'www.bing.com', query: 'feedscout', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.bing.com/search?form=QBLH',
  'https://www.bing.com/images/search?q=cat',
  'https://www.bing.com/',
  'https://example.com/search?q=feedscout',
]

describe('bing', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.bing.com/Search?q=feedscout'
    const page = bing.readUrl(value)

    expect(page?.key).toBe('search')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bing, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bing.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bing, [value, key, params], true)
    })
  })
})
