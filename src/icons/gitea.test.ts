import { describe, expect, it } from 'bun:test'
import { gitea } from './gitea.js'

describe('gitea', () => {
  it('should build the avatar of an owner on its instance', () => {
    const value = { owner: 'forgejo' }
    const expected = 'https://codeberg.org/user/avatar/forgejo/512'
    const site = gitea.forSite('https://codeberg.org/forgejo')

    expect(site?.buildUrl('user', value)).toBe(expected)
  })

  it('should build the avatar of an owner on an instance in a folder', () => {
    const value = {
      owner: 'alice',
      base: ['gitea'],
    }
    const expected = 'https://example.org/gitea/user/avatar/alice/512'
    const site = gitea.forSite('https://example.org/gitea/alice')

    expect(site?.buildUrl('user', value)).toBe(expected)
  })

  it('should read an avatar on a listed host', () => {
    const value = 'https://gitea.com/user/avatar/gitea/512'
    const expected = 'user'
    const key = gitea.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should build the image of the owner of an activity feed', () => {
    const value = { owner: 'forgejo' }
    const expected = 'https://codeberg.org/user/avatar/forgejo/512'
    const site = gitea.forSite('https://codeberg.org/forgejo')

    expect(site?.buildUrl('activity', value)).toBe(expected)
  })

  it('should build the image of the owner of a releases feed', () => {
    const value = { owner: 'forgejo' }
    const expected = 'https://codeberg.org/user/avatar/forgejo/512'
    const site = gitea.forSite('https://codeberg.org/forgejo')

    expect(site?.buildUrl('releases', value)).toBe(expected)
  })

  it('should build the image of the owner of a tags feed', () => {
    const value = { owner: 'forgejo' }
    const expected = 'https://codeberg.org/user/avatar/forgejo/512'
    const site = gitea.forSite('https://codeberg.org/forgejo')

    expect(site?.buildUrl('tags', value)).toBe(expected)
  })

  it('should build the image of the owner of a branch-commits feed', () => {
    const value = { owner: 'forgejo' }
    const expected = 'https://codeberg.org/user/avatar/forgejo/512'
    const site = gitea.forSite('https://codeberg.org/forgejo')

    expect(site?.buildUrl('branch-commits', value)).toBe(expected)
  })

  it('should build the image of the owner of a file-history feed', () => {
    const value = { owner: 'forgejo' }
    const expected = 'https://codeberg.org/user/avatar/forgejo/512'
    const site = gitea.forSite('https://codeberg.org/forgejo')

    expect(site?.buildUrl('file-history', value)).toBe(expected)
  })
})
