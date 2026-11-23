import { describe, expect, it } from 'bun:test'
import type { UrlValue } from '../types.js'
import { definePageUrls } from './pages.js'

const pages = definePageUrls(
  [
    { key: 'issue', main: 'https://example.com/issues/{issueId}' },
    { key: 'user', main: 'https://example.com/{username}/{*}' },
  ],
  { checks: { issueId: /^\d+$/ } },
)

describe('definePageUrls', () => {
  it('should read a URL by the row that takes it', () => {
    const value = 'https://example.com/issues/42'
    const expected: Record<string, string> = { issueId: '42' }
    const match = pages.read(value)

    expect(match?.key).toBe('issue')
    expect(match?.params).toEqual(expected)
  })

  it('should pass a URL a row check refuses to a looser row', () => {
    const value = 'https://example.com/issues/open'
    const expected: Record<string, UrlValue> = { username: 'issues', tail: ['open'] }
    const match = pages.read(value)

    expect(match?.key).toBe('user')
    expect(match?.params).toEqual(expected)
  })
})
