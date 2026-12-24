import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { gitlab } from './gitlab.js'

describe('gitlab', () => {
  it('should build the users API URL of a user', () => {
    const value = {
      values: { namespace: 'sytses' },
      variant: 'user',
    }
    const expected: FaviconEntry = {
      uri: 'https://gitlab.com/api/v4/users?username=sytses',
      key: 'api',
      pointers: ['/0/avatar_url'],
    }
    const site = gitlab.forSite('https://gitlab.com/sytses')

    expect(site?.getFaviconEntry('api', value)).toEqual(expected)
  })

  it('should build the groups API URL of a group', () => {
    const value = {
      values: { namespace: 'gitlab-org' },
      variant: 'group',
    }
    const expected: FaviconEntry = {
      uri: 'https://gitlab.com/api/v4/groups/gitlab-org',
      key: 'api',
      pointers: ['/avatar_url'],
    }
    const site = gitlab.forSite('https://gitlab.com/gitlab-org')

    expect(site?.getFaviconEntry('api', value)).toEqual(expected)
  })

  it('should build the groups API URL on a self-hosted instance', () => {
    const value = {
      values: { namespace: 'GNOME' },
      variant: 'group',
    }
    const expected: FaviconEntry = {
      uri: 'https://gitlab.gnome.org/api/v4/groups/GNOME',
      key: 'api',
      pointers: ['/avatar_url'],
    }
    const site = gitlab.forSite('https://gitlab.gnome.org/GNOME')

    expect(site?.getFaviconEntry('api', value)).toEqual(expected)
  })
})
