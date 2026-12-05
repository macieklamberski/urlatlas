import { describe, expect, it } from 'bun:test'
import { githubGist } from './githubGist.js'

describe('githubGist', () => {
  it('should build the avatar of a user', () => {
    const value = { username: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(githubGist.getFaviconUrl('icon', { values: value })).toBe(expected)
  })
})
