import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { dspace } from './dspace.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.org/collections/0a1b2c3d-4e5f-6789-abcd-ef0123456789',
    'collection',
    { uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/communities/0a1b2c3d-4e5f-6789-abcd-ef0123456789/search',
    'community',
    { uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/repo/collections/0a1b2c3d-4e5f-6789-abcd-ef0123456789',
    'collection',
    {
      uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789',
      scheme: 'https',
      host: 'example.org',
      base: ['repo'],
    },
  ],
  [
    'https://example.org/static/css/bootstrap/dspace-theme.css',
    'asset',
    { scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/jspui/static/css/bootstrap/dspace-theme.css',
    'asset',
    { scheme: 'https', host: 'example.org', base: ['jspui'] },
  ],
  [
    'https://example.org/jspui/static/css/bootstrap/bootstrap.min.css',
    'home',
    { scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/collections/not_hex', 'home', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/', 'home', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/collections/376236b0-16ee-4ede-a680-dfa9c0b88e70abc',
    'collection',
    { uuid: '376236b0-16ee-4ede-a680-dfa9c0b88e70abc', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/items/6d99b708-56f6-4009-a700-b0f6aa2d671b',
    'home',
    { scheme: 'https', host: 'example.org' },
  ],
]

describe('dspace', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(dspace, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/Collections/0a1b2c3d-4e5f-6789-abcd-ef0123456789'
    const options = { isAnyHost: true }
    const page = dspace.readUrl(value, options)

    expect(page?.key).toBe('collection')
    expect(page?.isLenientMatch).toBe(true)
  })
})
