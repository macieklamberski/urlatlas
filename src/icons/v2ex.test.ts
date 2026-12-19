import { describe, expect, it } from 'bun:test'
import { v2ex } from './v2ex.js'

describe('v2ex', () => {
  it('should build the API URL of a member', () => {
    const value = { username: 'Livid' }
    const expected = 'https://www.v2ex.com/api/members/show.json?username=Livid'

    expect(v2ex.buildUrl('member', value)).toBe(expected)
  })

  it('should build the API URL of a node', () => {
    const value = { node: 'python' }
    const expected = 'https://www.v2ex.com/api/nodes/show.json?name=python'

    expect(v2ex.buildUrl('node', value)).toBe(expected)
  })

  it('should give the avatar pointer of a member', () => {
    const value = { username: 'Livid' }
    const expected = ['/avatar_large']
    const entry = v2ex.getIconEntry('member', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should give the avatar pointer of a node', () => {
    const value = { node: 'python' }
    const expected = ['/avatar_large']
    const entry = v2ex.getIconEntry('node', value)

    expect(entry?.pointers).toEqual(expected)
  })
})
