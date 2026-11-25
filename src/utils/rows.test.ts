import { describe, expect, it } from 'bun:test'
import { defineTable, type UrlRow } from 'urlmason'
import type { FeedUrlRow } from '../types.js'
import { defineFeedUrls } from './feeds.js'
import { feedRows, pageRows, playerRows } from './rows.js'
import { digitsRegex, wordRegex } from './urls.js'

describe('feedRows', () => {
  it('should return the list it was given', () => {
    const value: Array<FeedUrlRow> = [
      { key: 'posts', main: 'https://example.com/feed', format: 'rss' },
    ]

    expect(feedRows(value)).toBe(value)
  })

  it('should give a table that throws for a key the list does not hold', () => {
    const value = feedRows([{ key: 'posts', main: 'https://example.com/feed' }])
    const feeds = defineFeedUrls('example', value)
    // @ts-expect-error: A key the list does not hold fails the typecheck too.
    const throwing = () => feeds.getFeedUrl('comments')

    expect(throwing).toThrow('No row for comments')
  })
})

describe('pageRows', () => {
  it('should return the list it was given', () => {
    const value: Array<UrlRow> = [{ key: 'blog', main: 'https://example.com/{blog}' }]

    expect(pageRows(value)).toBe(value)
  })

  it('should give a table that throws for a key the list does not hold', () => {
    const value = pageRows([{ key: 'blog', main: 'https://example.com/{blog}' }])
    const pages = defineTable(value)
    // @ts-expect-error: A key the list does not hold fails the typecheck too.
    const throwing = () => pages.buildUrl('profile')

    expect(throwing).toThrow('No row for profile')
  })

  it('should type the values of rows that check different names', () => {
    const value = pageRows([
      { key: 'user', main: 'https://example.com/{user}', checks: { user: wordRegex } },
      {
        key: 'post',
        main: 'https://example.com/{user}/{post}',
        checks: { user: wordRegex, post: digitsRegex },
      },
    ])
    const match = defineTable(value).readUrl('https://example.com/alice/42')
    // The annotation fails the typecheck where the values read as any value of any key.
    const post: string | undefined = match?.key === 'post' ? match.values.post : undefined
    const expected = '42'

    expect(post).toBe(expected)
  })
})

describe('playerRows', () => {
  it('should return the list it was given', () => {
    const value: Array<UrlRow> = [{ key: 'episode', main: 'https://example.com/embed/{episode}' }]

    expect(playerRows(value)).toBe(value)
  })

  it('should give a table that throws for a key the list does not hold', () => {
    const value = playerRows([{ key: 'episode', main: 'https://example.com/embed/{episode}' }])
    const players = defineTable(value)
    // @ts-expect-error: A key the list does not hold fails the typecheck too.
    const throwing = () => players.buildUrl('show')

    expect(throwing).toThrow('No row for show')
  })
})
