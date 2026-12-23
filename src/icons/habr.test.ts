import { describe, expect, it } from 'bun:test'
import { habr } from './habr.js'

describe('habr', () => {
  it('should read a numbered generic picture as a placeholder', () => {
    const value = 'https://assets.habr.com/habr-web/release_2.350.0/client/img/avatars/082.png'
    const isPlaceholder = habr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should build the card API URL of a user', () => {
    const value = { username: 'boomburum' }
    const expected = 'https://habr.com/kek/v2/users/boomburum/card'

    expect(habr.buildUrl('user', value)).toBe(expected)
  })

  it('should point at the avatar of a user', () => {
    const value = { username: 'boomburum' }
    const expected = ['/avatarUrl']
    const entry = habr.getIconEntry('user', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build the card API URL of a company', () => {
    const value = { company: 'yandex' }
    const expected = 'https://habr.com/kek/v2/companies/yandex/card'

    expect(habr.buildUrl('company', value)).toBe(expected)
  })

  it('should build the profile API URL of a hub', () => {
    const value = { hub: 'python' }
    const expected = 'https://habr.com/kek/v2/hubs/python/profile'

    expect(habr.buildUrl('hub', value)).toBe(expected)
  })

  it('should build the image of the owner of a hub-posts feed', () => {
    const value = { hub: 'python' }
    const expected = 'https://habr.com/kek/v2/hubs/python/profile'

    expect(habr.buildUrl('hub-posts', value)).toBe(expected)
  })

  it('should point at the image of a company', () => {
    const value = { company: 'yandex' }
    const expected = ['/imageUrl']
    const entry = habr.getIconEntry('company', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should point at the image of a hub', () => {
    const value = { hub: 'python' }
    const expected = ['/imageUrl']
    const entry = habr.getIconEntry('hub', value)

    expect(entry?.pointers).toEqual(expected)
  })
})
