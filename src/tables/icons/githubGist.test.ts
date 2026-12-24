import { describe, expect, it } from 'bun:test'
import { githubGist } from './githubGist.js'

describe('githubGist', () => {
  it('should build the avatar of a user', () => {
    const value = { username: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(githubGist.buildUrl('user', value)).toBe(expected)
  })

  it('should build the avatar of the user of starred gists', () => {
    const value = { username: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(githubGist.buildUrl('starred', value)).toBe(expected)
  })

  it('should build the image of the owner of a gists feed', () => {
    const value = { username: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(githubGist.buildUrl('gists', value)).toBe(expected)
  })
})
