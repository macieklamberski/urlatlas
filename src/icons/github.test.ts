import { describe, expect, it } from 'bun:test'
import { github } from './github.js'

describe('github', () => {
  it('should build the avatar of an owner', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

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
})
