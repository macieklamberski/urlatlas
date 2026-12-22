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
})
