import { describe, expect, it } from 'bun:test'
import type { FaviconEntry, FaviconSpellings } from '../types.js'
import { defineFaviconUrls, getMainFaviconUrl, withFaviconBuildHooks } from './favicons.js'
import { faviconRows } from './rows.js'

const favicons = defineFaviconUrls(
  'example',
  faviconRows([
    {
      key: 'api',
      main: 'https://api.example.com/groups/{group}.json',
      isBuildOnly: true,
      pointers: ['/data/icon', '/data/logo'],
    },
    {
      key: 'api',
      main: '{scheme}://{host}/api/users/{username}',
      isBuildOnly: true,
      variant: 'user',
      pointers: ['/avatar'],
    },
    {
      key: 'api',
      main: '{scheme}://{host}/api/organizations/{username}',
      isBuildOnly: true,
      variant: 'organization',
      pointers: ['/avatar'],
    },
    {
      key: 'api',
      main: 'https://api.example.com/apps?id={appId}',
      isBuildOnly: true,
      pointers: ['/apps/0/icon'],
      value: 'icon',
    },
    { key: 'placeholder', main: 'https://images.example.com/avatars/default.png' },
    {
      key: 'icon',
      main: 'https://images.example.com/avatars/{username}/large.{extension}',
      aliases: [
        'https://images.example.com/avatars/{username}/small.{extension}',
        'https://images.example.com/avatars/{username}/{size}.{extension}?crop={crop}',
      ],
    },
    { key: 'icon', main: 'https://images.example.com/apps/{appId}/{icon}.jpg' },
  ]),
  { hosts: { exact: ['example.com'] } },
)

describe('defineFaviconUrls', () => {
  describe('getFaviconUrl', () => {
    it('should build the icon row the values fill', () => {
      const value = {
        username: 'alice',
        extension: 'png',
      }
      const expected = 'https://images.example.com/avatars/alice/large.png'

      expect(favicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })

    it('should build the second icon row when only its values are given', () => {
      const value = {
        appId: '42',
        icon: 'a1b2c3',
      }
      const expected = 'https://images.example.com/apps/42/a1b2c3.jpg'

      expect(favicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })

    it('should build the row of the given variant', () => {
      const value = {
        values: { username: 'acme' },
        variant: 'organization',
      }
      const expected = 'https://example.com/api/organizations/acme'
      const page = favicons.forSite('https://example.com/acme')

      expect(page?.getFaviconUrl('api', value)).toBe(expected)
    })

    it('should write https on a {scheme} row built from values with no scheme', () => {
      const value = {
        values: {
          host: 'social.example.org',
          username: 'alice',
        },
        variant: 'user',
      }
      const expected = 'https://social.example.org/api/users/alice'

      expect(favicons.getFaviconUrl('api', value)).toBe(expected)
    })

    it('should write the scheme the table sets as its default', () => {
      const httpFavicons = defineFaviconUrls(
        'example',
        faviconRows([{ key: 'icon', main: '{scheme}://{host}/avatars/{username}.png' }]),
        { defaults: { scheme: 'http' } },
      )
      const value = {
        host: 'social.example.org',
        username: 'alice',
      }
      const expected = 'http://social.example.org/avatars/alice.png'

      expect(httpFavicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })

    it('should return undefined when no row takes the values', () => {
      const value = { channel: 'news' }

      expect(favicons.getFaviconUrl('icon', { values: value })).toBeUndefined()
    })

    it('should return undefined for a variant no row names', () => {
      const value = {
        values: { username: 'acme' },
        variant: 'team',
      }
      const page = favicons.forSite('https://example.com/acme')

      expect(page?.getFaviconUrl('api', value)).toBeUndefined()
    })
  })

  describe('getFaviconEntry', () => {
    it('should carry the pointers of the row that built the URL', () => {
      const value = { group: 'rust' }
      const expected: FaviconEntry = {
        uri: 'https://api.example.com/groups/rust.json',
        key: 'api',
        pointers: ['/data/icon', '/data/logo'],
      }

      expect(favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should carry the value the pointed field fills', () => {
      const value = { appId: '42' }
      const expected: FaviconEntry = {
        uri: 'https://api.example.com/apps?id=42',
        key: 'api',
        pointers: ['/apps/0/icon'],
        value: 'icon',
      }

      expect(favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should carry no pointers on an icon row', () => {
      const value = {
        appId: '42',
        icon: 'a1b2c3',
      }
      const expected: FaviconEntry = {
        uri: 'https://images.example.com/apps/42/a1b2c3.jpg',
        key: 'icon',
      }

      expect(favicons.getFaviconEntry('icon', { values: value })).toEqual(expected)
    })

    it('should return undefined when no row takes the values', () => {
      const value = { channel: 'news' }

      expect(favicons.getFaviconEntry('api', { values: value })).toBeUndefined()
    })
  })

  describe('getFaviconSpellings', () => {
    it('should return every spelling the row builds, the main URL first', () => {
      const value = {
        username: 'alice',
        extension: 'png',
      }
      const expected: FaviconSpellings = {
        uri: [
          'https://images.example.com/avatars/alice/large.png',
          'https://images.example.com/avatars/alice/small.png',
        ],
        key: 'icon',
      }

      expect(favicons.getFaviconSpellings('icon', { values: value })).toEqual(expected)
    })

    it('should return one spelling as a string', () => {
      const value = { group: 'rust' }
      const expected: FaviconSpellings = {
        uri: 'https://api.example.com/groups/rust.json',
        key: 'api',
        pointers: ['/data/icon', '/data/logo'],
      }

      expect(favicons.getFaviconSpellings('api', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFaviconUrl', () => {
    it('should write an alias as the main URL', () => {
      const value = 'https://images.example.com/avatars/alice/small.png'
      const expected = 'https://images.example.com/avatars/alice/large.png'

      expect(favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should drop the values only an alias writes', () => {
      const value = 'https://images.example.com/avatars/alice/48.png?crop=square'
      const expected = 'https://images.example.com/avatars/alice/large.png'

      expect(favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should drop a query no row names', () => {
      const value = 'https://images.example.com/avatars/alice/large.png?v=3'
      const expected = 'https://images.example.com/avatars/alice/large.png'

      expect(favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should return undefined for a placeholder', () => {
      const value = 'https://images.example.com/avatars/default.png'

      expect(favicons.getMainFaviconUrl(value)).toBeUndefined()
    })

    it('should return undefined for an image no row reads', () => {
      const value = 'https://cdn.example.org/avatars/alice.png'

      expect(favicons.getMainFaviconUrl(value)).toBeUndefined()
    })

    it('should write the main URL of an image read on any host', () => {
      const selfHosted = defineFaviconUrls(
        'example',
        faviconRows([
          {
            key: 'icon',
            main: '{scheme}://{host}/avatars/{username}/large.png',
            aliases: ['{scheme}://{host}/avatars/{username}/small.png'],
          },
        ]),
      )
      const value = 'https://social.example/avatars/alice/small.png'
      const options = { isAnyHost: true }
      const expected = 'https://social.example/avatars/alice/large.png'

      expect(selfHosted.getMainFaviconUrl(value, options)).toBe(expected)
    })
  })

  describe('readUrl', () => {
    it('should read a placeholder above the icon row that would read it', () => {
      const value = favicons.readUrl('https://images.example.com/avatars/default.png')?.key
      const expected = 'placeholder'

      expect(value).toBe(expected)
    })

    it('should never read an api row', () => {
      const value = 'https://api.example.com/groups/rust.json'

      expect(favicons.readUrl(value)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build an api row on the host of the page', () => {
      const value = {
        values: { username: 'alice' },
        variant: 'user',
      }
      const expected: FaviconEntry = {
        uri: 'http://social.example.org:8080/api/users/alice',
        key: 'api',
        pointers: ['/avatar'],
      }
      const page = favicons.forSite('http://social.example.org:8080/@alice')

      expect(page?.getFaviconEntry('api', value)).toEqual(expected)
    })

    it('should return undefined for a URL that is not http', () => {
      const value = 'mailto:alice@example.com'

      expect(favicons.forSite(value)).toBeUndefined()
    })
  })
})

describe('withFaviconBuildHooks', () => {
  const table = defineFaviconUrls(
    'example',
    faviconRows([
      { key: 'icon', main: 'https://images.example.com/{letter}/{username}.jpg' },
      { key: 'api', main: '{scheme}://{host}/api/{username}', isBuildOnly: true },
    ]),
  )
  const hooked = withFaviconBuildHooks(table, {
    values: (values) => {
      const username = String(values.username ?? '').toLowerCase()

      return { ...values, username, letter: username[0] }
    },
  })

  it('should build from the respelled values', () => {
    const value = { username: 'Alice' }
    const expected = 'https://images.example.com/a/alice.jpg'

    expect(hooked.getFaviconUrl('icon', { values: value })).toBe(expected)
  })

  it('should respell the values of an entry', () => {
    const value = { username: 'Alice' }
    const expected: FaviconEntry = {
      uri: 'https://images.example.com/a/alice.jpg',
      key: 'icon',
    }

    expect(hooked.getFaviconEntry('icon', { values: value })).toEqual(expected)
  })

  it('should respell the values of a build on one site', () => {
    const value = { username: 'Alice' }
    const expected = 'https://example.org/api/alice'
    const page = hooked.forSite('https://example.org/Alice')

    expect(page?.getFaviconUrl('api', { values: value })).toBe(expected)
  })

  it('should keep the read of the table', () => {
    const value = 'https://images.example.com/a/alice.jpg'
    const expected = 'https://images.example.com/a/alice.jpg'

    expect(hooked.getMainFaviconUrl(value)).toBe(expected)
  })
})

describe('getMainFaviconUrl', () => {
  it('should take the main URL from the first table that reads the image', () => {
    const value = 'https://images.example.com/avatars/alice/small.png'
    const expected = 'https://images.example.com/avatars/alice/large.png'

    expect(getMainFaviconUrl(value, [favicons])).toBe(expected)
  })

  it('should stop at the first table that reads the image as a placeholder', () => {
    const value = 'https://images.example.com/avatars/default.png'

    expect(getMainFaviconUrl(value, [favicons])).toBeUndefined()
  })
})
