import { describe, expect, it } from 'bun:test'
import { github } from './github.js'

describe('github', () => {
  it('should build the avatar of an owner', () => {
    const value = { owner: 'octocat' }
    const expected = 'https://github.com/octocat.png'

    expect(github.getFaviconUrl('icon', { values: value })).toBe(expected)
  })

  it('should build the avatar of an organization', () => {
    const value = { org: 'acme' }
    const expected = 'https://github.com/acme.png'

    expect(github.getFaviconUrl('icon', { values: value })).toBe(expected)
  })

  it('should keep the scheme of an http avatar in its main URL', () => {
    const value = 'http://github.com/octocat.png'

    expect(github.getMainFaviconUrl(value)).toBe(value)
  })
})
