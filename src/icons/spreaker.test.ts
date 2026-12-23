import { describe, expect, it } from 'bun:test'
import { spreaker } from './spreaker.js'

describe('spreaker', () => {
  it('should build the API URL of a show', () => {
    const value = { showId: '1433865' }
    const expected = 'https://api.spreaker.com/v2/shows/1433865'

    expect(spreaker.buildUrl('show', value)).toBe(expected)
  })

  it('should give the image pointer of a show', () => {
    const value = { showId: '1433865' }
    const expected = ['/response/show/image_original_url']
    const entry = spreaker.getIconEntry('show', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should build no icon from the user id of a user feed', () => {
    const value = { userId: '7251878' }

    expect(spreaker.buildUrl('podcast', value)).toBeUndefined()
  })

  it('should read the stock microphone image as a placeholder', () => {
    const value =
      'https://d3wo5wojvuv7l.cloudfront.net/images.spreaker.com/nuvolari-assets/green_square_mic.jpg'
    const isPlaceholder = spreaker.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the stock microphone image under a CDN transform as a placeholder', () => {
    const value =
      'https://d3wo5wojvuv7l.cloudfront.net/t_rss_itunes_square_1400/images.spreaker.com/nuvolari-assets/green_square_mic.jpg'
    const isPlaceholder = spreaker.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should build the show API URL of a show feed', () => {
    const value = { showId: '1433865' }
    const expected = 'https://api.spreaker.com/v2/shows/1433865'

    expect(spreaker.buildUrl('podcast', value)).toBe(expected)
  })
})
