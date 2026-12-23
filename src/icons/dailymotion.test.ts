import { describe, expect, it } from 'bun:test'
import { dailymotion } from './dailymotion.js'

describe('dailymotion', () => {
  it('should build the API URL of a user', () => {
    const value = { username: 'dailymotion' }
    const expected = 'https://api.dailymotion.com/user/dailymotion?fields=avatar_720_url'

    expect(dailymotion.buildUrl('user', value)).toBe(expected)
  })

  it('should build the API URL of a playlist', () => {
    const value = { id: 'x6hynp' }
    const expected = 'https://api.dailymotion.com/playlist/x6hynp?fields=owner.avatar_720_url'

    expect(dailymotion.buildUrl('playlist', value)).toBe(expected)
  })

  it('should read the generic silhouette as a placeholder', () => {
    const value = 'https://s1.dmcdn.net/d/5000002HraHpp/720x720'
    const isPlaceholder = dailymotion.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the generic silhouette at a smaller size as a placeholder', () => {
    const value = 'https://s1.dmcdn.net/d/5000002Oa8nfX/60x60'
    const isPlaceholder = dailymotion.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should not read an uploaded avatar', () => {
    const value = 'https://s1.dmcdn.net/u/QIeO1h3O8dH9GPIR/720x720'

    expect(dailymotion.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for another image under /d/', () => {
    const value = 'https://s1.dmcdn.net/d/photos/720x720'

    expect(dailymotion.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a path under /d/ on another site', () => {
    const value = 'https://cdn.example.org/d/photos/large.jpg'

    expect(dailymotion.readUrl(value, { isAnyHost: true })).toBeUndefined()
  })

  it('should build the image of the owner of a videos feed', () => {
    const value = { username: 'france24' }
    const expected = 'https://api.dailymotion.com/user/france24?fields=avatar_720_url'

    expect(dailymotion.buildUrl('videos', value)).toBe(expected)
  })
})
