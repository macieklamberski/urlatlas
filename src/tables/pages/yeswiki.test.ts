import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { yeswiki } from './yeswiki.js'

describe('yeswiki', () => {
  it('should read a page under the install root its session cookie names', () => {
    const value = 'https://example.org/wiki/?PagePrincipale'
    const options = { base: '/wiki/' }
    const expected = {
      scheme: 'https',
      host: 'example.org',
      base: ['wiki'],
      page: 'PagePrincipale',
    }
    const page: UrlMatch<string, UrlRow> | undefined = yeswiki.readUrl(value, options)

    expect(page?.key).toBe('site')
    expect(page?.values).toEqual(expected)
  })

  it('should read a page at the root of its host', () => {
    const value = 'https://example.org/?BazaR&vue=consulter'
    const options = { base: '/' }
    const expected = {
      scheme: 'https',
      host: 'example.org',
      page: 'BazaR',
    }
    const page = yeswiki.readUrl(value, options)

    expect(page?.values).toEqual(expected)
  })

  it('should return undefined for a page outside the install root', () => {
    const value = 'https://example.org/other/?PagePrincipale'
    const options = { base: '/wiki/' }

    expect(yeswiki.readUrl(value, options)).toBeUndefined()
  })
})
