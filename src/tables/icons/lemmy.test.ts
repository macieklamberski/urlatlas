import { describe, expect, it } from 'bun:test'
import { lemmy } from './lemmy.js'

describe('lemmy', () => {
  it('should build the API URL of a community on its instance', () => {
    const value = { community: 'asklemmy' }
    const expected = 'https://lemmy.ml/api/v3/community?name=asklemmy'
    const site = lemmy.forSite('https://lemmy.ml/c/asklemmy')

    expect(site?.buildUrl('community', value)).toBe(expected)
  })

  it('should build the API URL of a user on its instance', () => {
    const value = { username: 'nutomic' }
    const expected = 'https://lemmy.ml/api/v3/user?username=nutomic&limit=1'
    const site = lemmy.forSite('https://lemmy.ml/u/nutomic')

    expect(site?.buildUrl('user', value)).toBe(expected)
  })
})
