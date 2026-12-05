import { describe, expect, it } from 'bun:test'
import { gitea } from './gitea.js'

describe('gitea', () => {
  it('should build the avatar of an owner on its instance', () => {
    const value = { owner: 'forgejo' }
    const expected = 'https://codeberg.org/user/avatar/forgejo/512'
    const site = gitea.forSite('https://codeberg.org/forgejo')

    expect(site?.getFaviconUrl('icon', { values: value })).toBe(expected)
  })

  it('should build the avatar of an owner on an instance in a folder', () => {
    const value = {
      owner: 'alice',
      base: ['gitea'],
    }
    const expected = 'https://example.org/gitea/user/avatar/alice/512'
    const site = gitea.forSite('https://example.org/gitea/alice')

    expect(site?.getFaviconUrl('icon', { values: value })).toBe(expected)
  })

  it('should read an avatar on a listed host', () => {
    const value = 'https://gitea.com/user/avatar/gitea/512'
    const expected = 'icon'
    const key = gitea.readUrl(value)?.key

    expect(key).toBe(expected)
  })
})
