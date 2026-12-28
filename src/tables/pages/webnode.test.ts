import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { webnode } from './webnode.js'

const pageCases: Array<PageCase> = [
  [
    'https://d11bh4d8fhuq47.cloudfront.net/_system/client/js/compressed/frontend.package.js',
    'client',
    {},
  ],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://dave.webnode.es/quienes-somos-/',
    'section',
    { section: 'quienes-somos-', scheme: 'https', host: 'dave.webnode.es' },
  ],
  [
    'https://grace-concierge.webnode.vn/our-team/associate/',
    'section',
    {
      parent: ['our-team'],
      section: 'associate',
      scheme: 'https',
      host: 'grace-concierge.webnode.vn',
    },
  ],
  [
    'https://bob.webnode.page/%e0%ae%95%e0%ae%9f/',
    'site',
    { scheme: 'https', host: 'bob.webnode.page' },
  ],
  ['https://erin.webnode.cz/sitemap/', 'site', { scheme: 'https', host: 'erin.webnode.cz' }],
  [
    'https://erin.webnode.cz/about/sitemap/',
    'section',
    { parent: ['about'], section: 'sitemap', scheme: 'https', host: 'erin.webnode.cz' },
  ],
  ['https://erin.webnode.cz/rss/', 'site', { scheme: 'https', host: 'erin.webnode.cz' }],
  [
    'https://erin.webnode.cz/rss/newscbm_1/3/',
    'site',
    { list: 'newscbm_1', page: '3', scheme: 'https', host: 'erin.webnode.cz' },
  ],
  [
    'https://erin.webnode.cz/blog/',
    'section',
    { section: 'blog', scheme: 'https', host: 'erin.webnode.cz' },
  ],
  ['https://prisovice.knihovna.cz/', 'site', { scheme: 'https', host: 'prisovice.knihovna.cz' }],
  ['https://frank.webnode.sk/news/hasic/', 'site', { scheme: 'https', host: 'frank.webnode.sk' }],
  ['https://www.edumax.cz/products/petra/', 'site', { scheme: 'https', host: 'www.edumax.cz' }],
  [
    'https://alice-smith.webnode.cz/archive/news/',
    'site',
    { scheme: 'https', host: 'alice-smith.webnode.cz' },
  ],
  [
    'https://alice-smith.webnode.cz/about',
    'site',
    { scheme: 'https', host: 'alice-smith.webnode.cz' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  ['https://frank.webnode.sk/News/hasic/', 'site', { scheme: 'https', host: 'frank.webnode.sk' }],
]

describe('webnode', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://erin.webnode.cz/Sitemap/'
    const page = webnode.readUrl(value)

    expect(page?.key).toBe('site')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(webnode, [value, key, params], false)
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(webnode, [value, key, params], false, { base: [] })
  })

  it('should write a later page of the feed list as the list', () => {
    const value = 'https://erin.webnode.cz/rss/newscbm_1/3/'
    const expected = 'https://erin.webnode.cz/rss/'

    expect(webnode.getMainUrl(value)).toBe(expected)
  })

  it('should not write a feed of the site as the feed list', () => {
    const value = 'https://erin.webnode.cz/rss/all.xml'

    expect(webnode.getMainUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeRootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(webnode, [value, key, params], true, { base: [] })
      },
    )
  })
})
