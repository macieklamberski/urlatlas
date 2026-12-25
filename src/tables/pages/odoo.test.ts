import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { odoo } from './odoo.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/blog/news-1',
    'blog',
    { blog: 'news-1', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/news-1/ubuntu-touch-q-a-199-4013',
    'blog',
    { blog: 'news-1', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/news-1/post/a-post-12',
    'blog',
    { blog: 'news-1', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/fr_FR/blog/actualites-5',
    'blog',
    { language: 'fr_FR', blog: 'actualites-5', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/fr/blog/actualites-5',
    'blog',
    { language: 'fr', blog: 'actualites-5', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/es_419/blog/noticias-5',
    'blog',
    { language: 'es_419', blog: 'noticias-5', scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.odoo.com/Blog/news-1',
    'blog',
    { blog: 'news-1', scheme: 'https', host: 'example.odoo.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/abcd/blog/news-1',
  'https://example.com/blog',
  'https://example.com/blog/tag/audiocast-1',
  'https://example.com/blog/news',
  'https://example.com/a/b/blog/news-1',
]

describe('odoo', () => {
  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(odoo, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(odoo.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Blog/news-1'
    const options = { isAnyHost: true }
    const page = odoo.readUrl(value, options)

    expect(page?.key).toBe('blog')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(odoo, [value, key, params], true, { base: [] })
      },
    )
  })
})
