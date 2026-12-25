import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { zenfolio } from './zenfolio.js'

const pageCases: Array<PageCase> = [
  [
    'https://bobphotography.zenfolio.com/',
    'site',
    { site: 'bobphotography', domain: 'zenfolio.com', scheme: 'https' },
  ],
  ['https://zenfolio.com/blog/', 'platform', { host: 'zenfolio.com', scheme: 'https' }],
  ['https://www.zenfolio.com/', 'platform', { host: 'www.zenfolio.com', scheme: 'https' }],
  [
    'https://photos.example.zenfolio.com/',
    'platform',
    { host: 'photos.example.zenfolio.com', scheme: 'https' },
  ],
  [
    'http://bobphotography.zenfolio.com/',
    'site',
    { site: 'bobphotography', domain: 'zenfolio.com', scheme: 'http' },
  ],
  [
    'http://bobphotography.zenfolio.com/recent.rss',
    'site',
    { site: 'bobphotography', domain: 'zenfolio.com', scheme: 'http' },
  ],
  [
    'https://bobphotography.zenfolio.com/blog.atom',
    'site',
    { site: 'bobphotography', domain: 'zenfolio.com', scheme: 'https' },
  ],
  ['https://cdn.zenfolio.com/zf/css/style.css', 'asset', { scheme: 'https' }],
  ['http://cdn.zenfolio.com/zf/', 'asset', { scheme: 'http' }],
  ['https://cdn.zenfolio.com/zf', 'asset', { scheme: 'https' }],
]

describe('zenfolio', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(zenfolio, [value, key, params], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://cdn.zenfolio.com/Zf'
    const page = zenfolio.readUrl(value)

    expect(page?.key).toBe('asset')
    expect(page?.isLenientMatch).toBe(true)
  })
})
