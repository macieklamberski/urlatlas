import { describe, expect, it } from 'bun:test'
import { definePageUrls } from './pages.js'
import { digitsRegex } from './urls.js'

const searchParamsRegex = /^(?:q|page)$/i

const pages = definePageUrls(
  [
    { key: 'issue', main: 'https://example.com/issues/{issueId}' },
    { key: 'user', main: 'https://example.com/{username}{/tail*}' },
  ],
  { checks: { issueId: digitsRegex } },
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

  describe('declared parts', () => {
    const issuePages = definePageUrls(
      [
        {
          key: 'comment',
          main: 'https://example.com/issues/{issueId}#comment-{commentId}',
        },
        { key: 'issue', main: 'https://example.com/issues/{issueId}' },
        {
          key: 'issues',
          main: 'https://example.com/issues{?view}',
          aliases: ['https://example.com/issues.atom{?view}'],
        },
        { key: 'file', main: 'https://example.com/files{/path*}' },
      ],
      { checks: { issueId: digitsRegex, commentId: digitsRegex } },
    )

    // Every spelling a link can carry an undeclared part in, each beside a declared one.
    const undeclaredPartUrls: Array<string> = [
      'https://example.com/issues.atom?view=list&feed_token=abc123',
      'https://example.com/issues.atom?feed_token=abc123&view=list',
      'https://example.com/issues.atom?view=list&FEED_TOKEN=abc123',
      'https://example.com/issues.atom?view=list&feed%5Ftoken=abc123',
      'https://example.com/issues.atom?view=list&feed%255Ftoken=abc123',
      'https://example.com/issues.atom?view=list&feed_token%3Dabc123',
      'https://example.com/issues.atom?view=list&feed_token[]=abc123',
      'https://example.com/issues.atom?view=list&feed_token=abc123&feed_token=def456',
      'https://example.com/issues.atom?view=list&feed_token',
      'https://example.com/issues.atom?view=list&&feed_token=abc123',
      'https://example.com/issues.atom?view=list&amp;feed_token=abc123',
      'https://example.com/issues.atom?view=list&#38;feed_token=abc123',
      'https://example.com/issues.atom?view=list&feed_token&equals;abc123',
      'https://example.com/issues.atom?view=list&ampfeed_token=abc123',
      'https://example.com/issues.atom?view=list&return_to=%2Fissues%3Ffeed_token%3Dabc123',
      'https://example.com/issues.atom?view=list#feed_token=abc123',
      'https://example.com/issues.atom?view=list&made_up=abc123',
    ]

    it.each(undeclaredPartUrls)('should write only the declared part of %s', (value) => {
      const expected = 'https://example.com/issues?view=list'

      expect(issuePages.getMainUrl(value)).toBe(expected)
    })

    // A declared parameter that holds a query of its own drops whole.
    const innerQueryParamUrls: Array<string> = [
      'https://example.com/issues.atom?view=list;feed_token=abc123',
      'https://example.com/issues.atom?view=list%26feed_token%3Dabc123',
      'https://example.com/issues.atom?view=list%2526feed_token%253Dabc123',
      'https://example.com/issues.atom?view=list%26feed_token%26equals%3Babc123',
    ]

    it.each(innerQueryParamUrls)('should write no part of the view of %s', (value) => {
      const expected = 'https://example.com/issues'

      expect(issuePages.getMainUrl(value)).toBe(expected)
    })

    // A path that holds a query of its own.
    const innerQueryUrls: Array<string> = [
      'https://example.com/files/issues.atom%3Ffeed_token%3Dabc123',
      'https://example.com/files/issues.atom%253Ffeed_token%253Dabc123',
      'https://example.com/files/issues.atom%EF%BC%9Ffeed_token%EF%BC%9Dabc123',
      'https://example.com/files/issues.atom%3F/feed_token=abc123',
      'https://example.com/files/issues.atom&feed_token=abc123',
      'https://example.com/files/issues.atom&amp;feed_token=abc123',
      'https://example.com/files/issues.atom;feed_token=abc/123',
      'https://example.com/files/issues.atom&feed_token&equals;abc123',
    ]

    it.each(innerQueryUrls)('should give no main URL and no values for %s', (value) => {
      expect(issuePages.getMainUrl(value)).toBeUndefined()
      expect(issuePages.readUrl(value)).toBeUndefined()
    })

    it('should give no main URL and no values for a token name split over two values', () => {
      const videoPages = definePageUrls([
        { key: 'video', main: 'https://example.com/video/{id}_{slug}' },
      ])
      const value = 'https://example.com/video/x7tgad0%3Ffeed_token=abc123'

      expect(videoPages.getMainUrl(value)).toBeUndefined()
      expect(videoPages.readUrl(value)).toBeUndefined()
    })

    const mainUrlCases: Array<[string, string]> = [
      ['https://example.com/issues/42#comment-7', 'https://example.com/issues/42#comment-7'],
      ['https://example.com/issues/42#comment-abc', 'https://example.com/issues/42'],
      ['https://example.com/issues/42?a=1#top', 'https://example.com/issues/42'],
      ['https://example.com/files/key=1/a.csv', 'https://example.com/files/key=1/a.csv'],
      [
        'https://example.com/issues?view=ccl=au:"Smith ;" and se:\'\'=1',
        'https://example.com/issues?view=ccl=au:%22Smith%20;%22%20and%20se:%27%27=1',
      ],
      ['https://example.com/files/Q&A.csv', 'https://example.com/files/Q&A.csv'],
      ['https://example.com/files/Why%3F/a.csv', 'https://example.com/files/Why%3F/a.csv'],
      ['https://example.com/files/Q&A/key=1.txt', 'https://example.com/files/Q&A/key=1.txt'],
      ['https://example.com/files/C%23/key=1.txt', 'https://example.com/files/C%23/key=1.txt'],
      ['https://example.com/files/a;b/key=1.txt', 'https://example.com/files/a;b/key=1.txt'],
    ]

    it.each(mainUrlCases)('should write %s as %s', (value, expected) => {
      expect(issuePages.getMainUrl(value)).toBe(expected)
    })

    it('should read a path of many separators', () => {
      const value = `https://example.com/files/a=1${'&key['.repeat(200_000)}`
      const expected = 'file'
      const page = issuePages.readUrl(value)

      expect(page?.key).toBe(expected)
    })

    it('should read a path of many escaped tabs', () => {
      const value = `https://example.com/files/a&${'%09'.repeat(200_000)}`
      const expected = 'file'
      const page = issuePages.readUrl(value)

      expect(page?.key).toBe(expected)
    })
  })

  describe('queryParams', () => {
    const searchPages = definePageUrls(
      [{ key: 'search', main: 'https://example.com/search{?query*}' }],
      { queryParams: searchParamsRegex },
    )

    it('should write only the parameters the table names', () => {
      const value = 'https://example.com/search?q=cats&token=abc123&amp;page=2'
      const expected = 'https://example.com/search?q=cats&page=2'

      expect(searchPages.getMainUrl(value)).toBe(expected)
    })

    it('should read only the parameters the table names', () => {
      const value = 'https://example.com/search?q=cats&token=abc123'
      const expected = { query: { q: 'cats' } }
      const page = searchPages.readUrl(value)

      expect(page?.values).toEqual(expected)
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
