import { describe, expect, it } from 'bun:test'
import { definePageUrls } from './pages.js'

const pages = definePageUrls(
  [
    { key: 'issue', main: 'https://example.com/issues/{issueId}' },
    { key: 'user', main: 'https://example.com/{username}{/tail*}' },
  ],
  { checks: { issueId: /^\d+$/ } },
)

describe('definePageUrls', () => {
  it('should read www in front of a tenant label as that tenant when the table turns tenantWww on', () => {
    const tenantPages = definePageUrls([{ key: 'blog', main: 'https://{blog}.{domain}{/tail*}' }], {
      hosts: { tenant: ['example.com'] },
      lenient: { tenantWww: true },
    })
    const value = 'https://www.alice.example.com/about'
    const expected = {
      blog: 'alice',
      domain: 'example.com',
    }
    const match = tenantPages.readUrl(value)

    expect(match?.values).toEqual(expected)
  })

  it('should read a URL by the row that takes it', () => {
    const value = 'https://example.com/issues/42'
    const expected = { issueId: '42' }
    const match = pages.readUrl(value)

    expect(match?.key).toBe('issue')
    expect(match?.values).toEqual(expected)
  })

  it('should pass a URL a row check refuses to a looser row', () => {
    const value = 'https://example.com/issues/open'
    const expected = { username: 'issues' }
    const match = pages.readUrl(value)

    expect(match?.key).toBe('user')
    expect(match?.values).toEqual(expected)
  })

  it('should write https on a {scheme} row built from values with no scheme', () => {
    const sitePages = definePageUrls([{ key: 'site', main: '{scheme}://{host}/about' }])
    const value = { host: 'example.org' }
    const expected = 'https://example.org/about'

    expect(sitePages.buildUrl('site', value)).toBe(expected)
  })

  it('should write the scheme the table sets as its default', () => {
    const sitePages = definePageUrls([{ key: 'site', main: '{scheme}://{host}/about' }], {
      defaults: { scheme: 'http' },
    })
    const value = { host: 'example.org' }
    const expected = 'http://example.org/about'

    expect(sitePages.buildUrl('site', value)).toBe(expected)
  })

  describe('feedParams', () => {
    const feedPages = definePageUrls(
      [
        {
          key: 'issues',
          main: 'https://example.com/issues',
          aliases: ['https://example.com/issues.atom'],
        },
      ],
      { feedParams: ['key'] },
    )

    const mainUrlCases: Array<[string, string]> = [
      ['https://example.com/issues.atom?key=abc123', 'https://example.com/issues'],
      ['https://example.com/issues.atom?KEY=abc123', 'https://example.com/issues'],
      ['https://example.com/issues.atom?key', 'https://example.com/issues'],
      ['https://example.com/issues.atom?key=abc&key=def', 'https://example.com/issues'],
      ['https://example.com/issues.atom?a=1&key=abc123&b=2', 'https://example.com/issues?a=1&b=2'],
      ['https://example.com/issues.atom?a=1&amp;key=abc123', 'https://example.com/issues?a=1'],
      ['https://example.com/issues?key=abc123', 'https://example.com/issues'],
      ['https://example.com/issues.atom?monkey=1', 'https://example.com/issues?monkey=1'],
    ]

    it.each(mainUrlCases)('should write %s as %s', (value, expected) => {
      expect(feedPages.getMainUrl(value)).toBe(expected)
    })

    it('should return undefined for a URL no row reads', () => {
      const value = 'https://example.com/bugs?key=abc123'

      expect(feedPages.getMainUrl(value)).toBeUndefined()
    })
  })

  it('should read no URL of a field no row type names', () => {
    const pages = definePageUrls([
      {
        key: 'issue',
        main: 'https://example.com/issues/{issueId}',
        // @ts-expect-error: A misspelled field fails the typecheck.
        alias: ['https://example.com/bugs/{issueId}'],
      },
    ])
    const value = 'https://example.com/bugs/42'

    expect(pages.readUrl(value)).toBeUndefined()
  })
})
