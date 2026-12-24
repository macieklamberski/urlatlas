import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { peertube } from './peertube.js'

describe('peertube', () => {
  it('should build the API URL of an account on its instance', () => {
    const value = {
      values: { name: 'framasoft' },
      variant: 'account',
    }
    const expected: FaviconEntry = {
      uri: 'https://framatube.org/api/v1/accounts/framasoft',
      key: 'api',
      pointers: ['/avatars'],
    }
    const site = peertube.forSite('https://framatube.org/a/framasoft')

    expect(site?.getFaviconEntry('api', value)).toEqual(expected)
  })

  it('should build the API URL of a channel on its instance', () => {
    const value = {
      values: { name: 'non_frama' },
      variant: 'channel',
    }
    const expected: FaviconEntry = {
      uri: 'https://framatube.org/api/v1/video-channels/non_frama',
      key: 'api',
      pointers: ['/avatars'],
    }
    const site = peertube.forSite('https://framatube.org/c/non_frama')

    expect(site?.getFaviconEntry('api', value)).toEqual(expected)
  })

  it('should read an avatar on any instance', () => {
    const value =
      'https://framatube.org/lazy-static/avatars/5bcda318-5274-4682-9220-307f378f4382.png'
    const expected = 'icon'
    const key = peertube.readUrl(value, { isAnyHost: true })?.key

    expect(key).toBe(expected)
  })
})
