import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pmwiki } from './pmwiki.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/Main/HomePage',
    'page',
    { group: 'Main', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Projects',
    'page',
    { group: 'Projects', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/wiki/Cookbook/WebFeeds',
    'page',
    { group: 'Cookbook', scheme: 'https', host: 'example.com', base: ['wiki'] },
  ],
  [
    'https://example.com/index.php/Main/RecentChanges',
    'page',
    { group: 'Main', scheme: 'https', host: 'example.com', base: ['index.php'] },
  ],
  [
    'https://example.com/Projects/Router-Tools',
    'page',
    { group: 'Projects', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/pmwiki.php?n=Main.HomePage',
    'page',
    { group: 'Main', page: 'HomePage', scheme: 'https', host: 'example.com', base: ['pmwiki.php'] },
  ],
  [
    'https://example.com/pmwiki.php?n=Main/HomePage',
    'page',
    { group: 'Main', page: 'HomePage', scheme: 'https', host: 'example.com', base: ['pmwiki.php'] },
  ],
  [
    'https://example.com/pmwiki.php?n=Main',
    'page',
    { group: 'Main', scheme: 'https', host: 'example.com', base: ['pmwiki.php'] },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/wiki/pmwiki.php',
    'home',
    { scheme: 'https', host: 'example.com', base: ['wiki', 'pmwiki.php'] },
  ],
]

describe('pmwiki', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(pmwiki, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/pmwiki.php?N=Main.HomePage'
    const options = { isAnyHost: true }
    const page = pmwiki.readUrl(value, options)

    expect(page?.key).toBe('page')
    expect(page?.isLenientMatch).toBe(true)
  })
})
