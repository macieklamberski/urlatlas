import { describe, expect, it } from 'bun:test'
import { defineEmbedUrls } from './embeds.js'
import { embedRows } from './rows.js'

describe('defineEmbedUrls', () => {
  const rows = embedRows([
    {
      key: 'video',
      main: 'https://player.example.com/video/{id}',
      page: 'https://example.com/watch/{id}',
    },
    { key: 'live', main: 'https://player.example.com/live/{channel}' },
  ])
  const table = defineEmbedUrls(rows)

  it('should read a row page as the row', () => {
    const value = 'https://example.com/watch/abc'

    const read = table.readUrl(value)

    expect(read?.values).toEqual({ id: 'abc' })
  })

  it('should write a row page as the main URL', () => {
    const value = 'https://example.com/watch/abc'
    const expected = 'https://player.example.com/video/abc'

    expect(table.getMainUrl(value)).toBe(expected)
  })

  it('should build the page of a player URL', () => {
    const value = 'https://player.example.com/video/abc'
    const expected = 'https://example.com/watch/abc'

    expect(table.getPageUrl(value)).toBe(expected)
  })

  it('should return undefined for a row with no page', () => {
    expect(table.getPageUrl('https://player.example.com/live/news')).toBeUndefined()
  })

  it('should return undefined for a URL no row reads', () => {
    expect(table.getPageUrl('https://evil.test/video/abc')).toBeUndefined()
  })

  it('should build no page for a table whose rows name none', () => {
    const value = embedRows([{ key: 'live', main: 'https://player.example.com/live/{channel}' }])

    const pageless = defineEmbedUrls(value)

    expect(pageless.getPageUrl('https://player.example.com/live/news')).toBeUndefined()
  })
})
