import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { PageCase } from '../../platforms/cases.js'
import { openstatus } from './openstatus.js'

const pageCases: Array<PageCase> = [
  [
    'https://status.example.com/api/status/summary.json',
    'summary',
    { scheme: 'https', host: 'status.example.com' },
  ],
  [
    'http://status.example.com/api/status/summary.json',
    'summary',
    { scheme: 'http', host: 'status.example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://status.example.com/feed/rss',
  'https://status.example.com/status/api/status/summary.json',
]

describe('openstatus', () => {
  const options = { base: [] }

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    const page: UrlMatch<string, UrlRow> | undefined = openstatus.readUrl(value, options)

    expect(page?.key).toBe(key)
    expect(page?.values).toEqual(params)
  })

  it('should read the preview image of a status page by its slug', () => {
    const value = 'https://www.openstatus.dev/api/og/page?slug=status'
    const expected = {
      slug: 'status',
      scheme: 'https',
    }
    const page = openstatus.readUrl(value)

    expect(page?.key).toBe('preview')
    expect(page?.values).toEqual(expected)
  })

  it('should read the preview image with a trailing slash on its path', () => {
    const value = 'https://www.openstatus.dev/api/og/page/?slug=status'
    const expected = {
      slug: 'status',
      scheme: 'https',
    }
    const page = openstatus.readUrl(value)

    expect(page?.key).toBe('preview')
    expect(page?.values).toEqual(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(openstatus.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://status.example.com/Api/status/summary.json'
    const options = { isAnyHost: true }
    const page = openstatus.readUrl(value, options)

    expect(page?.key).toBe('summary')
    expect(page?.isLenientMatch).toBe(true)
  })
})
