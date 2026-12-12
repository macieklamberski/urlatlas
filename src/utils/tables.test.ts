import { describe, expect, it } from 'bun:test'
import { defineTable } from './tables.js'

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
})
