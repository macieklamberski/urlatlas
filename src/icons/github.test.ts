import { describe, expect, it } from 'bun:test'
import { github } from './github.js'

describe('github', () => {
  it('should build the avatar of an owner', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('user', value)).toBe(expected)
  })

  it('should build the avatar of an account id', () => {
    const value = { id: '583231' }
    const expected = 'https://avatars.githubusercontent.com/u/583231'

    expect(github.buildUrl('user', value)).toBe(expected)
  })

  it('should build the avatar of the organization a discussions page names', () => {
    const value = { org: 'community' }
    const expected = 'https://github.com/community.png'

    expect(github.buildUrl('discussions', value)).toBe(expected)
  })

  it('should keep the scheme of an http avatar in its main URL', () => {
    const value = 'http://github.com/octocat.png'

    expect(github.getMainUrl(value)).toBe(value)
  })

  it('should read an avatar by name on the avatar host as the owner', () => {
    const value = 'https://avatars.githubusercontent.com/octocat'
    const expected = {
      owner: 'octocat',
      scheme: 'https',
    }

    const read = github.readUrl(value)

    expect(read?.values).toEqual(expected)
  })

  it('should write an avatar by name on the avatar host as its main URL', () => {
    const value = 'https://avatars.githubusercontent.com/octocat'
    const expected = 'https://github.com/octocat.png'

    expect(github.getMainUrl(value)).toBe(expected)
  })

  it('should read an avatar by id as the account id', () => {
    const value = 'https://avatars.githubusercontent.com/u/583231?v=4'
    const expected = {
      id: '583231',
      scheme: 'https',
    }

    const read = github.readUrl(value)

    expect(read?.values).toEqual(expected)
  })

  it('should read an avatar by id on a numbered avatar host as the account id', () => {
    const value = 'https://avatars0.githubusercontent.com/u/583231'
    const expected = {
      label: 'avatars0',
      id: '583231',
      scheme: 'https',
    }

    const read = github.readUrl(value)

    expect(read?.values).toEqual(expected)
  })

  it('should write an avatar by id on a numbered avatar host as its main URL', () => {
    const value = 'https://avatars3.githubusercontent.com/u/583231?v=4'
    const expected = 'https://avatars.githubusercontent.com/u/583231'

    expect(github.getMainUrl(value)).toBe(expected)
  })

  it('should return undefined for an id path on another githubusercontent.com host', () => {
    const value = 'https://camo.githubusercontent.com/u/583231'

    expect(github.readUrl(value)).toBeUndefined()
  })

  it('should build the avatar of the owner of a repository', () => {
    const value = {
      owner: 'torvalds',
      repo: 'linux',
    }
    const expected = 'https://github.com/torvalds.png'

    expect(github.buildUrl('repo', value)).toBe(expected)
  })

  it('should build the avatar of the owner of repository discussions', () => {
    const value = {
      owner: 'vercel',
      repo: 'next.js',
    }
    const expected = 'https://github.com/vercel.png'

    expect(github.buildUrl('repo-discussions', value)).toBe(expected)
  })

  it('should build the image of the owner of a private-activity feed', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('private-activity', value)).toBe(expected)
  })

  it('should leave the token of a private-activity feed out of the image', () => {
    const value = {
      owner: 'octocat',
      token: 'AAAB3NzaC1yc2EAAAADAQABAAABAQ',
    }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('private-activity', value)).toBe(expected)
  })

  it('should build the image of the owner of an activity feed', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('activity', value)).toBe(expected)
  })

  it('should build the image of the owner of a releases feed', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('releases', value)).toBe(expected)
  })

  it('should build the image of the owner of a commits feed', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('commits', value)).toBe(expected)
  })

  it('should build the image of the owner of a tags feed', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('tags', value)).toBe(expected)
  })

  it('should build the image of the owner of a wiki feed', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('wiki', value)).toBe(expected)
  })

  it('should build the image of the owner of a discussion-category feed', () => {
    const value = { org: 'community' }
    const expected = 'https://github.com/community.png'

    expect(github.buildUrl('discussion-category', value)).toBe(expected)
  })

  it('should build the image of the owner of a repository discussion-category feed', () => {
    const value = {
      owner: 'community',
      repo: 'community',
      category: 'announcements',
    }
    const expected = 'https://github.com/community.png'

    expect(github.buildUrl('discussion-category', value)).toBe(expected)
  })

  it('should build the image of the owner of a repository discussions feed', () => {
    const value = {
      owner: 'community',
      repo: 'community',
    }
    const expected = 'https://github.com/community.png'

    expect(github.buildUrl('discussions', value)).toBe(expected)
  })

  it('should build the image of the owner of a branch-commits feed', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('branch-commits', value)).toBe(expected)
  })

  it('should build the image of the owner of a file-history feed', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.buildUrl('file-history', value)).toBe(expected)
  })
})
