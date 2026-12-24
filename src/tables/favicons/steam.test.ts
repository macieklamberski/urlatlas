import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { steam } from './steam.js'

describe('steam', () => {
  it('should build the API URL of an app with the value its field fills', () => {
    const value = { appId: '620' }
    const expected: FaviconEntry = {
      uri: 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]=620',
      key: 'api',
      pointers: ['/response/apps/0/icon'],
      value: 'icon',
    }

    expect(steam.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should build the icon of an app from its hash', () => {
    const value = {
      appId: '620',
      icon: '25a5a16b2423bf7487ac5340b5b0948cef48c5f8',
    }
    const expected =
      'https://shared.fastly.steamstatic.com/community_assets/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8.jpg'

    expect(steam.getFaviconUrl('icon', { values: value })).toBe(expected)
  })

  it('should build no icon without its hash', () => {
    const value = { appId: '620' }

    expect(steam.getFaviconUrl('icon', { values: value })).toBeUndefined()
  })
})
