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

  it('should build the image of the owner of a project-announcements feed', () => {
    const value = { project: 'ubuntu' }
    const expected = 'https://api.launchpad.net/devel/ubuntu/logo'

    expect(launchpad.buildUrl('project-announcements', value)).toBe(expected)
  })

  it('should build the image of the owner of a person-bugs feed', () => {
    const value = { username: 'sabdfl' }
    const expected = 'https://api.launchpad.net/devel/~sabdfl/mugshot'

    expect(launchpad.buildUrl('person-bugs', value)).toBe(expected)
  })

  it('should build the image of the owner of a project-bugs feed', () => {
    const value = { project: 'ubuntu' }
    const expected = 'https://api.launchpad.net/devel/ubuntu/logo'

    expect(launchpad.buildUrl('project-bugs', value)).toBe(expected)
  })

  it('should build the image of the owner of a person-branches feed', () => {
    const value = { username: 'sabdfl' }
    const expected = 'https://api.launchpad.net/devel/~sabdfl/mugshot'

    expect(launchpad.buildUrl('person-branches', value)).toBe(expected)
  })

  it('should build the image of the owner of a project-branches feed', () => {
    const value = { project: 'ubuntu' }
    const expected = 'https://api.launchpad.net/devel/ubuntu/logo'

    expect(launchpad.buildUrl('project-branches', value)).toBe(expected)
  })

  it('should build the image of the owner of a person-revisions feed', () => {
    const value = { username: 'sabdfl' }
    const expected = 'https://api.launchpad.net/devel/~sabdfl/mugshot'

    expect(launchpad.buildUrl('person-revisions', value)).toBe(expected)
  })

  it('should build the image of the owner of a project-revisions feed', () => {
    const value = { project: 'ubuntu' }
    const expected = 'https://api.launchpad.net/devel/ubuntu/logo'

    expect(launchpad.buildUrl('project-revisions', value)).toBe(expected)
  })

  it('should build the image of a person named in another letter case', () => {
    const value = { username: 'Sabdfl' }
    const expected = 'https://api.launchpad.net/devel/~sabdfl/mugshot'

    expect(launchpad.buildUrl('person', value)).toBe(expected)
  })

  it('should keep the letter case of a project name', () => {
    const value = { project: 'Ubuntu' }
    const expected = 'https://api.launchpad.net/devel/Ubuntu/logo'

    expect(launchpad.buildUrl('project', value)).toBe(expected)
  })

  it('should build the mugshot of a person read on Code', () => {
    const value = { username: 'cjwatson' }
    const expected = 'https://api.launchpad.net/devel/~cjwatson/mugshot'

    expect(launchpad.buildUrl('codePerson', value)).toBe(expected)
  })

  it('should build the logo of a project read on Bugs', () => {
    const value = { project: 'launchpad' }
    const expected = 'https://api.launchpad.net/devel/launchpad/logo'

    expect(launchpad.buildUrl('bugsProject', value)).toBe(expected)
  })

  it('should write the main URL of a mugshot named in another letter case in lowercase', () => {
    const value = 'https://api.launchpad.net/devel/~Sabdfl/mugshot'
    const expected = 'https://api.launchpad.net/devel/~sabdfl/mugshot'

    expect(launchpad.getMainUrl(value)).toBe(expected)
  })

  it('should build the logo of the distribution of a source package', () => {
    const value = {
      distribution: 'ubuntu',
      sourcePackage: 'bash',
    }
    const expected = 'https://api.launchpad.net/devel/ubuntu/logo'

    expect(launchpad.buildUrl('sourcePackage', value)).toBe(expected)
  })

  it('should build the logo of the distribution of a package-bugs feed', () => {
    const value = {
      distribution: 'ubuntu',
      sourcePackage: 'bash',
    }
    const expected = 'https://api.launchpad.net/devel/ubuntu/logo'

    expect(launchpad.buildUrl('package-bugs', value)).toBe(expected)
  })

  it('should build the logo of the distribution of a package branch', () => {
    const value = {
      owner: 'ubuntu-branches',
      distribution: 'ubuntu',
      series: 'trusty',
      sourcePackage: 'hello',
      branch: 'trusty',
    }
    const expected = 'https://api.launchpad.net/devel/ubuntu/logo'

    expect(launchpad.buildUrl('branch', value)).toBe(expected)
  })

  it('should build the logo of the project of a project branch', () => {
    const value = {
      owner: 'bzr-pqm',
      project: 'bzr',
      branch: 'bzr.dev',
    }
    const expected = 'https://api.launchpad.net/devel/bzr/logo'

    expect(launchpad.buildUrl('branch', value)).toBe(expected)
  })

  it('should build the image of the owner of a personal branch', () => {
    const value = {
      owner: 'mbp',
      project: '+junk',
      branch: 'bzrsite-draft',
    }
    const expected = 'https://api.launchpad.net/devel/~mbp/mugshot'

    expect(launchpad.buildUrl('branch', value)).toBe(expected)
  })
})
