import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { lemmy } from './lemmy.js'

describe('lemmy', () => {
  it('should build the API URL of a community on its instance', () => {
    const value = { community: 'asklemmy' }
    const expected: FaviconEntry = {
      uri: 'https://lemmy.ml/api/v3/community?name=asklemmy',
      key: 'api',
      pointers: ['/community_view/community/icon'],
    }
    const site = lemmy.forSite('https://lemmy.ml/c/asklemmy')

    expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should build the API URL of a user on its instance', () => {
    const value = { username: 'nutomic' }
    const expected: FaviconEntry = {
      uri: 'https://lemmy.ml/api/v3/user?username=nutomic&limit=1',
      key: 'api',
      pointers: ['/person_view/person/avatar'],
    }
    const site = lemmy.forSite('https://lemmy.ml/u/nutomic')

    expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
  })
})
