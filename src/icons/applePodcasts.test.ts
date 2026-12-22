import { describe, expect, it } from 'bun:test'
import { applePodcasts } from './applePodcasts.js'

describe('applePodcasts', () => {
  it('should build the lookup URL of a podcast', () => {
    const value = { id: '1200361736' }
    const expected = 'https://itunes.apple.com/lookup?id=1200361736'

    expect(applePodcasts.buildUrl('podcast', value)).toBe(expected)
  })

  it('should give the artwork pointer of the lookup', () => {
    const value = { id: '1200361736' }
    const expected = ['/results/0/artworkUrl600']
    const entry = applePodcasts.getIconEntry('podcast', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build the lookup URL in the storefront of the page locale', () => {
    const value = {
      id: '1482133926',
      locale: 'ru',
    }
    const expected = 'https://itunes.apple.com/lookup?id=1482133926&country=ru'

    expect(applePodcasts.buildUrl('podcast', value)).toBe(expected)
  })

  it('should build the lookup URL in the British storefront of a gb page', () => {
    const value = {
      id: '354668519',
      locale: 'gb',
    }
    const expected = 'https://itunes.apple.com/lookup?id=354668519&country=gb'

    expect(applePodcasts.buildUrl('podcast', value)).toBe(expected)
  })

  it('should build the lookup URL in the gb storefront of a uk page', () => {
    const value = {
      id: '354668519',
      locale: 'uk',
    }
    const expected = 'https://itunes.apple.com/lookup?id=354668519&country=gb'

    expect(applePodcasts.buildUrl('podcast', value)).toBe(expected)
  })

  it('should build the lookup URL with no storefront for a language locale', () => {
    const value = {
      id: '354668519',
      locale: 'en',
    }
    const expected = 'https://itunes.apple.com/lookup?id=354668519'

    expect(applePodcasts.buildUrl('podcast', value)).toBe(expected)
  })
})
