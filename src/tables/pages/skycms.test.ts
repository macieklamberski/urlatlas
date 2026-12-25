import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { skycms } from './skycms.js'

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/2503/miasto-i-gmina.html',
    'page',
    { pageId: '2503', slug: 'miasto-i-gmina', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/2571/ogloszenia.html?page=2',
    'page',
    { pageId: '2571', slug: 'ogloszenia', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/13206/strefa-przedsiebiorcy.html',
    'page',
    { pageId: '13206', slug: 'strefa-przedsiebiorcy', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/3467/lista-kanalow-rss.html',
    'rss-list',
    { pageId: '3467', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/cms/public/image/default/bip_v4/favicon/favicon-32x32.png',
    'template',
    { template: 'bip_v4', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/clients/cms_example/image/default/bip/logo.png',
    'template',
    { client: 'example', template: 'bip', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/rss/2503/miasto-i-gmina.html',
    'page',
    { pageId: '2503', slug: 'miasto-i-gmina', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com/xml/2503/miasto-i-gmina.html',
  'https://example.com/cms/public/image/default/portal/logo.png',
]

describe('skycms', () => {
  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(skycms, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(skycms.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/3467/Lista-kanalow-rss.html'
    const options = { isAnyHost: true }
    const page = skycms.readUrl(value, options)

    expect(page?.key).toBe('rss-list')
    expect(page?.isLenientMatch).toBe(true)
  })
})
