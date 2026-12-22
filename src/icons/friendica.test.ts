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

  it('should build the image of the owner of a posts feed', () => {
    const value = { username: 'clacke' }
    const expected = 'https://libranet.de/photo/profile/clacke'
    const site = friendica.forSite('https://libranet.de/profile/clacke')

    expect(site?.buildUrl('posts', value)).toBe(expected)
  })

  it('should build the image of the owner of a comments feed', () => {
    const value = { username: 'clacke' }
    const expected = 'https://libranet.de/photo/profile/clacke'
    const site = friendica.forSite('https://libranet.de/profile/clacke')

    expect(site?.buildUrl('comments', value)).toBe(expected)
  })

  it('should build the image of the owner of a replies feed', () => {
    const value = { username: 'clacke' }
    const expected = 'https://libranet.de/photo/profile/clacke'
    const site = friendica.forSite('https://libranet.de/profile/clacke')

    expect(site?.buildUrl('replies', value)).toBe(expected)
  })

  it('should build the image of the owner of an activity feed', () => {
    const value = { username: 'clacke' }
    const expected = 'https://libranet.de/photo/profile/clacke'
    const site = friendica.forSite('https://libranet.de/profile/clacke')

    expect(site?.buildUrl('activity', value)).toBe(expected)
  })

  it('should not read an image named after another word as a placeholder', () => {
    const value = 'https://example.org/images/person-jane.jpg'

    expect(friendica.readUrl(value, { isAnyHost: true })).toBeUndefined()
  })
})
