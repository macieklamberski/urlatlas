import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { cocolog } from './cocolog.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.cocolog-nifty.com/blog/',
    'blog',
    { host: 'example.cocolog-nifty.com', blog: 'blog', scheme: 'https' },
  ],
  [
    'https://example.cocolog-nifty.com/blog/2024/01/post-1a2b.html',
    'blog',
    {
      host: 'example.cocolog-nifty.com',
      blog: 'blog',
      scheme: 'https',
    },
  ],
  [
    'http://example.air-nifty.com/consulting/cat12345/index.html',
    'blog',
    {
      host: 'example.air-nifty.com',
      blog: 'consulting',
      scheme: 'http',
    },
  ],
  [
    'https://example.cocolog-nifty.com/',
    'home',
    { host: 'example.cocolog-nifty.com', scheme: 'https' },
  ],
  [
    'https://example.cocolog-nifty.com/.shared/js/ax.js',
    'home',
    { host: 'example.cocolog-nifty.com', scheme: 'https' },
  ],
  [
    'https://example.cocolog-nifty.com/about.html',
    'home',
    { host: 'example.cocolog-nifty.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.cocolog-nifty.com/blog/',
  'https://app.f.cocolog-nifty.com/t/rsd/335263',
  'https://cocolog-nifty.com/blog/',
  'https://example.com/blog/',
]

describe('cocolog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(cocolog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(cocolog.readUrl(value)).toBeUndefined()
  })
})
