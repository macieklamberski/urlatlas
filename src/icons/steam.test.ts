import { describe, expect, it } from 'bun:test'
import { steam } from './steam.js'

describe('steam', () => {
  it('should build the API URL of an app without the hash of its icon', () => {
    const value = { appId: '620' }
    const expected = 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]=620'

    expect(steam.buildUrl('app', value)).toBe(expected)
  })

  it('should build the icon of an app from its hash', () => {
    const value = {
      appId: '620',
      icon: '25a5a16b2423bf7487ac5340b5b0948cef48c5f8',
    }
    const expected =
      'https://shared.fastly.steamstatic.com/community_assets/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8.jpg'

    expect(steam.buildUrl('app', value)).toBe(expected)
  })

  it('should build the API URL of a store app without the hash of its icon', () => {
    const value = { appId: '620' }
    const expected = 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]=620'

    expect(steam.buildUrl('storeApp', value)).toBe(expected)
  })

  it('should build the icon of a store app from its hash', () => {
    const value = {
      appId: '620',
      icon: '25a5a16b2423bf7487ac5340b5b0948cef48c5f8',
    }
    const expected =
      'https://shared.fastly.steamstatic.com/community_assets/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8.jpg'

    expect(steam.buildUrl('storeApp', value)).toBe(expected)
  })

  it('should read an icon as the icon of an app', () => {
    const value =
      'https://shared.fastly.steamstatic.com/community_assets/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8.jpg'
    const expected = 'app'
    const key = steam.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should write an icon on the akamai host as the fastly one', () => {
    const value =
      'https://shared.akamai.steamstatic.com/community_assets/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8.jpg'
    const expected =
      'https://shared.fastly.steamstatic.com/community_assets/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8.jpg'

    expect(steam.getMainUrl(value)).toBe(expected)
  })

  it('should build the image of the owner of a news feed', () => {
    const value = { appId: '440' }
    const expected = 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]=440'

    expect(steam.buildUrl('news', value)).toBe(expected)
  })
})
