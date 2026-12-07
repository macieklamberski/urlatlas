import { describe, expect, it } from 'bun:test'
import { defineEmbedUrls } from './embeds.js'
import { embedRows } from './rows.js'

describe('defineEmbedUrls', () => {
  const rows = embedRows([
    {
      key: 'video',
      main: 'https://player.example.com/video/{id}',
      page: 'https://example.com/watch/{id}',
      profile: 'https://example.com/{user}',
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

  it('should read a URL a player template reads as that row, not as a page', () => {
    const value = embedRows([
      { key: 'video', main: 'https://player.example.com/{id}', page: 'https://example.com/{id}' },
      {
        key: 'clip',
        main: 'https://player.example.com/clip/{id}',
        aliases: ['{scheme}://{host}/{id}'],
      },
    ])
    const table = defineEmbedUrls(value, { hosts: { exact: ['example.com'] } })
    const read = table.readUrl('https://example.com/abc')

    expect(read?.key).toBe('clip')
  })

  it('should write the main URL of the first row sharing a page whose values fill it', () => {
    const value = embedRows([
      {
        key: 'book',
        main: 'https://player.example.com/{user}/{book}#p={page}',
        page: 'https://example.com/{user}/{book}',
      },
      {
        key: 'book',
        main: 'https://player.example.com/{user}/{book}',
        page: 'https://example.com/{user}/{book}',
      },
    ])
    const table = defineEmbedUrls(value)
    const mainUrl = table.getMainUrl('https://example.com/alice/notes')

    expect(mainUrl).toBe('https://player.example.com/alice/notes')
  })

  it('should read a page on any host when the caller asks for any host', () => {
    const value = embedRows([
      { key: 'post', main: '{scheme}://{host}/embed/{id}', page: '{scheme}://{host}/@{user}/{id}' },
    ])
    const table = defineEmbedUrls(value)
    const read = table.readUrl('https://social.example/@alice/123', { isAnyHost: true })

    expect(read?.values).toEqual({ scheme: 'https', host: 'social.example', id: '123' })
  })

  it('should write a page read on any host as the main URL', () => {
    const value = embedRows([
      {
        key: 'post',
        main: 'https://player.example.com/post/{id}',
        page: '{scheme}://{host}/@{user}/{id}',
      },
    ])
    const table = defineEmbedUrls(value)
    const url = 'https://social.example/@alice/123'
    const expected = 'https://player.example.com/post/123'

    expect(table.getMainUrl(url, { isAnyHost: true })).toBe(expected)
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

  it('should read a row profile as its author', () => {
    const value = 'https://example.com/alice'

    const read = table.readProfileUrl(value)

    expect(read?.values).toEqual({ user: 'alice' })
  })

  it('should read no embed from a row profile', () => {
    expect(table.readUrl('https://example.com/alice')).toBeUndefined()
  })

  it('should read no profile from a player URL', () => {
    expect(table.readProfileUrl('https://player.example.com/video/abc')).toBeUndefined()
  })

  it('should read no profile for a table whose rows name none', () => {
    const value = embedRows([{ key: 'live', main: 'https://player.example.com/live/{channel}' }])

    const profileless = defineEmbedUrls(value)

    expect(profileless.readProfileUrl('https://example.com/alice')).toBeUndefined()
  })

  it('should build no page for a table whose rows name none', () => {
    const value = embedRows([{ key: 'live', main: 'https://player.example.com/live/{channel}' }])

    const pageless = defineEmbedUrls(value)

    expect(pageless.getPageUrl('https://player.example.com/live/news')).toBeUndefined()
  })
})
