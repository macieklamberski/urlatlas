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

  describe('tokenParams', () => {
    const tokenPages = definePageUrls(
      [
        {
          key: 'issues',
          main: 'https://example.com/issues',
          aliases: ['https://example.com/issues.atom'],
        },
        { key: 'file', main: 'https://example.com/files{/path*}' },
      ],
      { tokenParams: ['feed_token', 'key'] },
    )

    // Every spelling a link can carry a token in, each beside a filter the page keeps.
    const filteredTokenUrls: Array<string> = [
      'https://example.com/issues.atom?state=opened&feed_token=abc123',
      'https://example.com/issues.atom?feed_token=abc123&state=opened',
      'https://example.com/issues.atom?state=opened&FEED_TOKEN=abc123',
      'https://example.com/issues.atom?state=opened&feed%5Ftoken=abc123',
      'https://example.com/issues.atom?state=opened&feed%255Ftoken=abc123',
      'https://example.com/issues.atom?state=opened&feed_token%3Dabc123',
      'https://example.com/issues.atom?state=opened&feed_token[]=abc123',
      'https://example.com/issues.atom?state=opened&%20feed_token=abc123',
      'https://example.com/issues.atom?state=opened&+feed_token=abc123',
      'https://example.com/issues.atom?state=opened&feed_token=abc123&feed_token=def456',
      'https://example.com/issues.atom?state=opened&feed_token=abc123&key=def456',
      'https://example.com/issues.atom?state=opened&&feed_token=abc123',
      'https://example.com/issues.atom?state=opened&amp;feed_token=abc123',
      'https://example.com/issues.atom?state=opened&amp;amp;feed_token=abc123',
      'https://example.com/issues.atom?state=opened&amp%3Bfeed_token=abc123',
      'https://example.com/issues.atom?state=opened&#38;feed_token=abc123',
      'https://example.com/issues.atom?state=opened&#038;feed_token=abc123',
      'https://example.com/issues.atom?state=opened&#x26;feed_token=abc123',
      'https://example.com/issues.atom?state=opened&feed_token&#x3D;abc123',
      'https://example.com/issues.atom?state=opened&feed_token&#61;abc123',
      'https://example.com/issues.atom?state=opened&feed_token&equals;abc123',
      'https://example.com/issues.atom?state=opened&feed_token%26equals%3Babc123',
      'https://example.com/issues.atom?state=opened&feed&lowbar;token=abc123',
      'https://example.com/issues.atom?state=opened&feed&lowbar%3Btoken=abc123',
      'https://example.com/issues.atom?state=opened&feed_token&equals%3Babc123',
      'https://example.com/issues.atom?state=opened&feed_token&#61abc123',
      'https://example.com/issues.atom?state=opened&#38feed_token=abc123',
      'https://example.com/issues.atom?state=opened&ampfeed_token=abc123',
      'https://example.com/issues.atom?state=opened&return_to=%2Fissues%3Ffeed_token%26%2361abc123',
      'https://example.com/issues.atom?state=opened#feed_token&#61abc123',
      'https://example.com/issues.atom?state=opened&return_to=%2Fissues%3Ffeed_token%3Dabc123',
      'https://example.com/issues.atom?state=opened&return_to=%252Fissues%253Ffeed_token%253Dabc123',
      'https://example.com/issues.atom?state=opened&note=%ZZ;feed_token=abc123',
      'https://example.com/issues.atom?state=opened#feed_token=abc123',
      'https://example.com/issues.atom?state=opened#?feed_token=abc123',
      'https://example.com/issues.atom?state=opened#top&feed_token=abc123',
      'https://example.com/issues.atom?state=opened#feed%5Ftoken=abc123',
    ]

    it.each(filteredTokenUrls)('should drop the token of %s and keep the filter', (value) => {
      const expected = 'https://example.com/issues?state=opened'

      expect(tokenPages.getMainUrl(value)).toBe(expected)
    })

    // A token written into the value of a filter drops the whole filter with it.
    const joinedTokenUrls: Array<string> = [
      'https://example.com/issues.atom?state=opened;feed_token=abc123',
      'https://example.com/issues.atom?state=opened?feed_token=abc123',
    ]

    it.each(joinedTokenUrls)('should drop the filter that holds the token in %s', (value) => {
      const expected = 'https://example.com/issues'

      expect(tokenPages.getMainUrl(value)).toBe(expected)
    })

    // An escaped `?`, or an `&` with no `?` before it, puts the query of the feed into its path.
    const pathTokenUrls: Array<string> = [
      'https://example.com/files/issues.atom%3Ffeed_token%3Dabc123',
      'https://example.com/files/issues.atom%253Ffeed_token%253Dabc123',
      'https://example.com/files/issues.atom&feed_token=abc123',
      'https://example.com/files/issues.atom&amp;feed_token=abc123',
      'https://example.com/files/issues.atom&amp;amp;feed_token=abc123',
      'https://example.com/files/issues.atom;feed_token=abc/123',
      'https://example.com/files/issues.atom%3Fstate=opened&feed_token=abc123',
      'https://example.com/files/issues.atom&state=opened&feed_token=abc123',
      'https://example.com/files/issues.atom&amp;state=opened&amp;feed_token=abc123',
      'https://example.com/files/issues.atom&feed_token&equals;abc123',
    ]

    it.each(pathTokenUrls)('should cut the path of %s before its token', (value) => {
      const expected = 'https://example.com/files/issues.atom'

      expect(tokenPages.getMainUrl(value)).toBe(expected)
    })

    it('should read the row of the path before the token', () => {
      const value = 'https://example.com/issues.atom%3Ffeed_token%3Dabc123'
      const expected = 'https://example.com/issues'

      expect(tokenPages.getMainUrl(value)).toBe(expected)
    })

    it('should read no token into a value of the page', () => {
      const value = 'https://example.com/files/issues.atom%3Ffeed_token%3Dabc123'
      const expected = { path: ['issues.atom'] }
      const page = tokenPages.readUrl(value)

      expect(page?.values).toEqual(expected)
    })

    it('should cut a path of many separators', () => {
      const value = `https://example.com/files/issues.atom%3F${'&key['.repeat(100_000)}&key=abc123`
      const expected = 'https://example.com/files/issues.atom'

      expect(tokenPages.getMainUrl(value)).toBe(expected)
    })

    const keptCases: Array<[string, string]> = [
      ['https://example.com/issues.atom?feed&#95;token=abc123', 'https://example.com/issues?feed'],
      ['https://example.com/issues#key', 'https://example.com/issues#key'],
      ['https://example.com/issues?q=%23key', 'https://example.com/issues?q=%23key'],
      ['https://example.com/issues?q=why%3F+key', 'https://example.com/issues?q=why%3F+key'],
      ['https://example.com/files/key', 'https://example.com/files/key'],
      ['https://example.com/files/key=1/a.csv', 'https://example.com/files/key=1/a.csv'],
      ['https://example.com/files/Q&A.atom&key=abc123', 'https://example.com/files/Q&A.atom'],
      [
        'https://example.com/files/Why%3F/issues.atom&key=abc123',
        'https://example.com/files/Why%3F/issues.atom',
      ],
      ['https://example.com/issues.atom?key&open', 'https://example.com/issues?open'],
      ['https://example.com/issues.atom?key=abc123#note_12', 'https://example.com/issues#note_12'],
      ['https://example.com/files/r%26b%3Fkey%3Dabc123', 'https://example.com/files/r&b'],
      [
        'https://example.com/issues?path=/key=1/a.csv',
        'https://example.com/issues?path=/key=1/a.csv',
      ],
      ['https://example.com/issues.atom?monkey=1', 'https://example.com/issues?monkey=1'],
      ['https://example.com/issues.atom?q=key%3Dvalue', 'https://example.com/issues?q=key%3Dvalue'],
      ['https://example.com/issues.atom?sort=key', 'https://example.com/issues?sort=key'],
      ['https://example.com/issues#note_12', 'https://example.com/issues#note_12'],
    ]

    it.each(keptCases)('should write %s as %s', (value, expected) => {
      expect(tokenPages.getMainUrl(value)).toBe(expected)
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
