import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { travellerspoint } from './travellerspoint.js'

const pageCases: Array<PageCase> = [
  [
    'https://alicetravels.travellerspoint.com/',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'https' },
  ],
  [
    'https://alicetravels.travellerspoint.com/426/',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'https' },
  ],
  [
    'https://alicetravels.travellerspoint.com/co/4/',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'https' },
  ],
  [
    'http://alicetravels.travellerspoint.com/',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'http' },
  ],
  [
    'https://alicetravels.travellerspoint.com/rss.xml',
    'blog',
    { blog: 'alicetravels', domain: 'travellerspoint.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.travellerspoint.com/',
  'https://www.travellerspoint.com/blog.cfm',
  'https://travellerspoint.com/',
  'https://alicetravels.example.com/',
  'https://www.travellerspoint.com/',
  'https://example.com/',
]

describe('travellerspoint', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(travellerspoint, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(travellerspoint.readUrl(value)).toBeUndefined()
  })
})
