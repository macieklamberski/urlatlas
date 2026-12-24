import { describe, expect, it } from 'bun:test'
import { gitlab } from './gitlab.js'

describe('gitlab', () => {
  it('should build the users API URL of a namespace first', () => {
    const value = { namespace: 'sytses' }
    const expected = 'https://gitlab.com/api/v4/users?username=sytses'
    const site = gitlab.forSite('https://gitlab.com/sytses')

    expect(site?.buildUrl('namespace', value)).toBe(expected)
  })

  it('should build the groups API URL of a namespace through its variant', () => {
    const value = { namespace: 'gitlab-org' }
    const expected = 'https://gitlab.com/api/v4/groups/gitlab-org'
    const site = gitlab.forSite('https://gitlab.com/gitlab-org')
    const select = (row: (typeof gitlab.rows)[number]) => row.variant === 'group'

    expect(site?.buildUrl('namespace', value, { select })).toBe(expected)
  })

  it('should build the groups API URL on a self-hosted instance', () => {
    const value = { namespace: 'GNOME' }
    const expected = 'https://gitlab.gnome.org/api/v4/groups/GNOME'
    const site = gitlab.forSite('https://gitlab.gnome.org/GNOME')
    const select = (row: (typeof gitlab.rows)[number]) => row.variant === 'group'

    expect(site?.buildUrl('namespace', value, { select })).toBe(expected)
  })

  it('should build the users API URL of a user page', () => {
    const value = { user: 'sytses' }
    const expected = 'https://gitlab.com/api/v4/users?username=sytses'
    const site = gitlab.forSite('https://gitlab.com/users/sytses/activity')

    expect(site?.buildUrl('user', value)).toBe(expected)
  })

  it('should build the groups API URL of a top-level group', () => {
    const value = { group: ['gitlab-org'] }
    const expected = 'https://gitlab.com/api/v4/groups/gitlab-org'
    const site = gitlab.forSite('https://gitlab.com/groups/gitlab-org')

    expect(site?.buildUrl('group', value)).toBe(expected)
  })

  it('should build nothing for a nested group', () => {
    const value = { group: ['gitlab-org', 'security-products'] }
    const site = gitlab.forSite('https://gitlab.com/groups/gitlab-org/security-products')

    expect(site?.buildUrl('group', value)).toBeUndefined()
  })

  it('should build the image of the owner of a group-issues feed', () => {
    const value = { group: 'gitlab-org' }
    const expected = 'https://gitlab.com/api/v4/groups/gitlab-org'
    const site = gitlab.forSite('https://gitlab.com/gitlab-org')

    expect(site?.buildUrl('group-issues', value)).toBe(expected)
  })

  it('should build the image of the owner of a group-merge-requests feed', () => {
    const value = { group: 'gitlab-org' }
    const expected = 'https://gitlab.com/api/v4/groups/gitlab-org'
    const site = gitlab.forSite('https://gitlab.com/gitlab-org')

    expect(site?.buildUrl('group-merge-requests', value)).toBe(expected)
  })
})
