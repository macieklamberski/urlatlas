import { describe, expect, it } from 'bun:test'
import { defineCategoryTable, defineTable } from './tables.js'

const numberRegex = /^\d+$/

describe('defineTable', () => {
  it('should read a URL by its rows and options', () => {
    const table = defineTable([{ key: 'tag', main: 'https://{host}/tag/{tag}' }], {
      hosts: { exact: ['example.com'] },
    })
    const value = 'https://example.com/tag/news'
    const read = table.readUrl(value)

    expect(read?.values.tag).toBe('news')
  })

  it('should read no URL on a host its options leave out', () => {
    const table = defineTable([{ key: 'tag', main: 'https://{host}/tag/{tag}' }], {
      hosts: { exact: ['example.com'] },
    })
    const value = 'https://example.org/tag/news'

    expect(table.readUrl(value)).toBeUndefined()
  })

  it('should write https on a {scheme} row built from values with no scheme', () => {
    const table = defineTable([{ key: 'site', main: '{scheme}://{host}/about' }])
    const value = { host: 'example.org' }
    const expected = 'https://example.org/about'

    expect(table.buildUrl('site', value)).toBe(expected)
  })

  it('should write the scheme the table sets as its default', () => {
    const table = defineTable([{ key: 'site', main: '{scheme}://{host}/about' }], {
      defaults: { scheme: 'http' },
    })
    const value = { host: 'example.org' }
    const expected = 'http://example.org/about'

    expect(table.buildUrl('site', value)).toBe(expected)
  })

  it('should write the scheme a value gives over the default', () => {
    const table = defineTable([{ key: 'site', main: '{scheme}://{host}/about' }])
    const value = {
      scheme: 'http',
      host: 'example.org',
    }
    const expected = 'http://example.org/about'

    expect(table.buildUrl('site', value)).toBe(expected)
  })
})

describe('defineCategoryTable', () => {
  it('should read a doubled slash on a table of the feeds category', () => {
    const table = defineCategoryTable('feeds', [{ key: 'feed', main: 'https://example.com/feed' }])
    const value = 'https://example.com//feed'

    const match = table.readUrl(value)

    expect(match?.key).toBe('feed')
  })

  it('should read no doubled slash on a table of the embeds category', () => {
    const table = defineCategoryTable('embeds', [{ key: 'feed', main: 'https://example.com/feed' }])
    const value = 'https://example.com//feed'

    expect(table.readUrl(value)).toBeUndefined()
  })

  it('should let a lenient mark of the table win over the mark of its category', () => {
    const table = defineCategoryTable(
      'feeds',
      [{ key: 'feed', main: 'https://example.com/feed' }],
      {
        lenient: { slashRun: false },
      },
    )
    const value = 'https://example.com//feed'

    expect(table.readUrl(value)).toBeUndefined()
  })

  it('should pass a URL a row check refuses to a looser row on a table of the pages category', () => {
    const table = defineCategoryTable(
      'pages',
      [
        { key: 'issue', main: 'https://example.com/issues/{issueId}' },
        { key: 'user', main: 'https://example.com/{username}{/tail*}' },
      ],
      { checks: { issueId: numberRegex } },
    )
    const value = 'https://example.com/issues/open'

    const match = table.readUrl(value)

    expect(match?.key).toBe('user')
  })

  it('should write https on a {scheme} row built from values with no scheme', () => {
    const table = defineCategoryTable('feeds', [{ key: 'feed', main: '{scheme}://{host}/feed' }])
    const value = { host: 'example.org' }
    const expected = 'https://example.org/feed'

    expect(table.buildUrl('feed', value)).toBe(expected)
  })
})
