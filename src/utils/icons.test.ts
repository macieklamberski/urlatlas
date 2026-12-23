import { describe, expect, it } from 'bun:test'
import { isString } from 'trousse'
import type { IconEntry } from '../types.js'
import { defineIconUrls, type IconBuildHooks, withIconBuildHooks } from './icons.js'
import { iconRows } from './rows.js'

const icons = iconRows([
  {
    key: 'user',
    main: 'https://example.com/avatars/default.png',
    isPlaceholder: true,
  },
  { key: 'user', main: 'https://example.com/avatars/{username}.png' },
])

describe('defineIconUrls', () => {
  it('should build the image of an entity past its placeholder', () => {
    const value = { username: 'alice' }
    const expected = 'https://example.com/avatars/alice.png'
    const table = defineIconUrls(icons)

    expect(table.buildUrl('user', value)).toBe(expected)
  })

  it('should write https on a {scheme} row built from values with no scheme', () => {
    const value = {
      host: 'social.example.org',
      username: 'alice',
    }
    const expected = 'https://social.example.org/avatars/alice.png'
    const table = defineIconUrls(
      iconRows([{ key: 'user', main: '{scheme}://{host}/avatars/{username}.png' }]),
    )

    expect(table.buildUrl('user', value)).toBe(expected)
  })

  it('should build no placeholder for an entity without values', () => {
    const table = defineIconUrls(icons)

    expect(table.buildUrl('user', {})).toBeUndefined()
  })

  it('should read the placeholder as its row', () => {
    const value = 'https://example.com/avatars/default.png'
    const table = defineIconUrls(icons)
    const isPlaceholder = table.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should build no placeholder on the table of a site', () => {
    const table = defineIconUrls(icons)
    const site = table.forSite('https://example.com/')

    expect(site?.buildUrls('user', {})).toHaveLength(0)
  })
})

describe('getIconEntry', () => {
  const profileIcons = iconRows([
    {
      key: 'profile',
      main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
      isBuildOnly: true,
      pointers: ['/avatar'],
    },
  ])
  const appIcons = iconRows([
    {
      key: 'app',
      main: 'https://shared.fastly.steamstatic.com/community_assets/images/apps/{appId}/{icon}.jpg',
    },
    {
      key: 'app',
      main: 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]={appId}',
      isBuildOnly: true,
      pointers: ['/response/apps/0/icon'],
      value: 'icon',
    },
  ])

  it('should return the built URL with the pointers of its row', () => {
    const value = {
      host: 'mastodon.social',
      username: 'alice',
    }
    const expected: IconEntry<'profile'> = {
      uri: 'https://mastodon.social/api/v1/accounts/lookup?acct=alice',
      key: 'profile',
      pointers: ['/avatar'],
    }
    const table = defineIconUrls(profileIcons)

    expect(table.getIconEntry('profile', value)).toEqual(expected)
  })

  it('should return the value of the first row the values fill', () => {
    const value = { appId: '440' }
    const expected: IconEntry<'app'> = {
      uri: 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]=440',
      key: 'app',
      pointers: ['/response/apps/0/icon'],
      value: 'icon',
    }
    const table = defineIconUrls(appIcons)

    expect(table.getIconEntry('app', value)).toEqual(expected)
  })

  it('should return the entry of the image row past its placeholder', () => {
    const value = { username: 'alice' }
    const expected: IconEntry<'user'> = {
      uri: 'https://example.com/avatars/alice.png',
      key: 'user',
    }
    const table = defineIconUrls(icons)

    expect(table.getIconEntry('user', value)).toEqual(expected)
  })

  it('should return no entry for a placeholder row alone', () => {
    const table = defineIconUrls(icons)

    expect(table.getIconEntry('user', {})).toBeUndefined()
  })

  it('should skip the rows the select leaves out', () => {
    const value = {
      appId: '440',
      icon: 'abc123',
    }
    const expected: IconEntry<'app'> = {
      uri: 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]=440',
      key: 'app',
      pointers: ['/response/apps/0/icon'],
      value: 'icon',
    }
    const table = defineIconUrls(appIcons)
    const entry = table.getIconEntry('app', value, { select: (row) => row.isBuildOnly === true })

    expect(entry).toEqual(expected)
  })

  it('should return the entry on the table of a site', () => {
    const value = { username: 'alice' }
    const expected: IconEntry<'profile'> = {
      uri: 'https://mastodon.social/api/v1/accounts/lookup?acct=alice',
      key: 'profile',
      pointers: ['/avatar'],
    }
    const table = defineIconUrls(profileIcons)
    const site = table.forSite('https://mastodon.social/@alice')

    expect(site?.getIconEntry('profile', value)).toEqual(expected)
  })

  it('should return no placeholder entry on the table of a site', () => {
    const table = defineIconUrls(icons)
    const site = table.forSite('https://example.com/')

    expect(site?.getIconEntry('user', {})).toBeUndefined()
  })

  it('should respell the values through the build hooks', () => {
    const value = {
      host: 'mastodon.social',
      username: 'Alice',
    }
    const expected: IconEntry<'profile'> = {
      uri: 'https://mastodon.social/api/v1/accounts/lookup?acct=alice',
      key: 'profile',
      pointers: ['/avatar'],
    }
    const table = withIconBuildHooks(defineIconUrls(profileIcons), {
      values: (values) => ({ ...values, username: String(values.username).toLowerCase() }),
    })

    expect(table.getIconEntry('profile', value)).toEqual(expected)
  })

  it('should respell the values through the build hooks on the table of a site', () => {
    const value = { username: 'Alice' }
    const expected: IconEntry<'profile'> = {
      uri: 'https://mastodon.social/api/v1/accounts/lookup?acct=alice',
      key: 'profile',
      pointers: ['/avatar'],
    }
    const table = withIconBuildHooks(defineIconUrls(profileIcons), {
      values: (values) => ({ ...values, username: String(values.username).toLowerCase() }),
    })
    const site = table.forSite('https://mastodon.social/@alice')

    expect(site?.getIconEntry('profile', value)).toEqual(expected)
  })
})

describe('withIconBuildHooks', () => {
  const lowercaseHooks: IconBuildHooks = {
    values: (values) => {
      if (!isString(values.username)) {
        return values
      }

      return { ...values, username: values.username.toLowerCase() }
    },
  }

  it('should write a read value through the build hooks in its main URL', () => {
    const value = 'https://example.com/avatars/Alice.png'
    const expected = 'https://example.com/avatars/alice.png'
    const table = withIconBuildHooks(defineIconUrls(icons), lowercaseHooks)

    expect(table.getMainUrl(value)).toBe(expected)
  })

  it('should keep the main URL of a placeholder row', () => {
    const value = 'https://example.com/avatars/default.png'
    const expected = 'https://example.com/avatars/default.png'
    const table = withIconBuildHooks(defineIconUrls(icons), lowercaseHooks)

    expect(table.getMainUrl(value)).toBe(expected)
  })
})
