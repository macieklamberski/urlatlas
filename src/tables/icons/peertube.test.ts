import { describe, expect, it } from 'bun:test'
import { peertube } from './peertube.js'

describe('peertube', () => {
  it('should build the API URL of an account on its instance', () => {
    const value = { name: 'framasoft' }
    const expected = 'https://framatube.org/api/v1/accounts/framasoft'
    const site = peertube.forSite('https://framatube.org/a/framasoft')

    expect(site?.buildUrl('account', value)).toBe(expected)
  })

  it('should build the API URL of a channel on its instance', () => {
    const value = { name: 'non_frama' }
    const expected = 'https://framatube.org/api/v1/video-channels/non_frama'
    const site = peertube.forSite('https://framatube.org/c/non_frama')

    expect(site?.buildUrl('channel', value)).toBe(expected)
  })

  it('should read an avatar on any instance as an image of either', () => {
    const value =
      'https://framatube.org/lazy-static/avatars/5bcda318-5274-4682-9220-307f378f4382.png'
    const expected = 'image'
    const key = peertube.readUrl(value, { isAnyHost: true })?.key

    expect(key).toBe(expected)
  })
})
