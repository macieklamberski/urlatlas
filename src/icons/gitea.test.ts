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

  it('should build the API URL of a repository', () => {
    const value = {
      owner: 'gitea',
      repo: 'tea',
    }
    const expected = 'https://gitea.com/api/v1/repos/gitea/tea'
    const site = gitea.forSite('https://gitea.com/gitea/tea')

    expect(site?.buildUrl('repo', value)).toBe(expected)
  })

  it('should point at the avatar of a repository before its owner', () => {
    const value = {
      owner: 'gitea',
      repo: 'tea',
    }
    const expected = ['/avatar_url', '/owner/avatar_url']
    const entry = gitea.forSite('https://gitea.com/gitea/tea')?.getIconEntry('repo', value)

    expect(entry?.pointers).toEqual(expected)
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

  it('should build the repository API URL of a repository activity feed', () => {
    const value = {
      owner: 'forgejo',
      repo: 'forgejo',
    }
    const expected = 'https://codeberg.org/api/v1/repos/forgejo/forgejo'
    const site = gitea.forSite('https://codeberg.org/forgejo/forgejo')

    expect(site?.buildUrl('activity', value)).toBe(expected)
  })

  it('should point at the repository image, then the owner image, of a repository feed', () => {
    const value = {
      owner: 'forgejo',
      repo: 'forgejo',
    }
    const expected = ['/avatar_url', '/owner/avatar_url']
    const site = gitea.forSite('https://codeberg.org/forgejo/forgejo')
    const entry = site?.getIconEntry('activity', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build the repository API URL of a releases feed', () => {
    const value = {
      owner: 'forgejo',
      repo: 'forgejo',
    }
    const expected = 'https://codeberg.org/api/v1/repos/forgejo/forgejo'
    const site = gitea.forSite('https://codeberg.org/forgejo/forgejo')

    expect(site?.buildUrl('releases', value)).toBe(expected)
  })

  it('should build the repository API URL of a tags feed', () => {
    const value = {
      owner: 'forgejo',
      repo: 'forgejo',
    }
    const expected = 'https://codeberg.org/api/v1/repos/forgejo/forgejo'
    const site = gitea.forSite('https://codeberg.org/forgejo/forgejo')

    expect(site?.buildUrl('tags', value)).toBe(expected)
  })

  it('should build the repository API URL of a branch-commits feed', () => {
    const value = {
      owner: 'forgejo',
      repo: 'forgejo',
      branch: 'forgejo',
    }
    const expected = 'https://codeberg.org/api/v1/repos/forgejo/forgejo'
    const site = gitea.forSite('https://codeberg.org/forgejo/forgejo')

    expect(site?.buildUrl('branch-commits', value)).toBe(expected)
  })

  it('should build the repository API URL of a file-history feed', () => {
    const value = {
      owner: 'forgejo',
      repo: 'forgejo',
      path: ['forgejo', 'README.md'],
    }
    const expected = 'https://codeberg.org/api/v1/repos/forgejo/forgejo'
    const site = gitea.forSite('https://codeberg.org/forgejo/forgejo')

    expect(site?.buildUrl('file-history', value)).toBe(expected)
  })

  it('should build the repository API URL on an instance in a folder', () => {
    const value = {
      owner: 'alice',
      repo: 'notes',
      base: ['gitea'],
    }
    const expected = 'https://example.org/gitea/api/v1/repos/alice/notes'
    const site = gitea.forSite('https://example.org/gitea/alice/notes')

    expect(site?.buildUrl('releases', value)).toBe(expected)
  })
})
