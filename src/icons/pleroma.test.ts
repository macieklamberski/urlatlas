import { describe, expect, it } from 'bun:test'
import { pleroma } from './pleroma.js'

describe('pleroma', () => {
  it('should build the lookup URL of an account on its instance', () => {
    const value = { username: 'lain' }
    const expected = 'https://lain.com/api/v1/accounts/lookup?acct=lain'
    const site = pleroma.forSite('https://lain.com/users/lain')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should give the avatar pointer of the lookup', () => {
    const value = { username: 'lain' }
    const expected = ['/avatar']
    const entry = pleroma.forSite('https://lain.com/users/lain')?.getIconEntry('profile', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should read the default avatar on any instance as a placeholder', () => {
    const value = 'https://stereophonic.space/images/avi.png'
    const isPlaceholder = pleroma.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })
})
