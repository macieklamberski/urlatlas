import { describe, expect, it } from 'bun:test'
import { friendica } from './friendica.js'

describe('friendica', () => {
  it('should build the profile photo URL of an account on its node', () => {
    const value = { username: 'clacke' }
    const expected = 'https://libranet.de/photo/profile/clacke'
    const site = friendica.forSite('https://libranet.de/profile/clacke')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should read the default photo on any node as a placeholder', () => {
    const value = 'https://libranet.de/images/person-300.jpg'
    const isPlaceholder = friendica.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })
})
