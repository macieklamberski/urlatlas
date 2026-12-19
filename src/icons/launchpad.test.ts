import { describe, expect, it } from 'bun:test'
import { launchpad } from './launchpad.js'

describe('launchpad', () => {
  it('should build the mugshot of a person', () => {
    const value = { username: 'cjwatson' }
    const expected = 'https://api.launchpad.net/devel/~cjwatson/mugshot'

    expect(launchpad.buildUrl('person', value)).toBe(expected)
  })

  it('should build the logo of a project', () => {
    const value = { project: 'launchpad' }
    const expected = 'https://api.launchpad.net/devel/launchpad/logo'

    expect(launchpad.buildUrl('project', value)).toBe(expected)
  })

  it('should build the mugshot of a person read on Bugs', () => {
    const value = { username: 'cjwatson' }
    const expected = 'https://api.launchpad.net/devel/~cjwatson/mugshot'

    expect(launchpad.buildUrl('bugsPerson', value)).toBe(expected)
  })

  it('should build the logo of a project read on Code', () => {
    const value = { project: 'launchpad' }
    const expected = 'https://api.launchpad.net/devel/launchpad/logo'

    expect(launchpad.buildUrl('codeProject', value)).toBe(expected)
  })
})
