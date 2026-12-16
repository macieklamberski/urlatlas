import { describe, expect, it } from 'bun:test'
import { defineIconUrls } from './icons.js'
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
