import { describe, expect, it } from 'bun:test'
import { soundcloud } from './soundcloud.js'

describe('soundcloud', () => {
  it('should read an artwork as an image of a track or a playlist', () => {
    const value = 'https://i1.sndcdn.com/artworks-000067273316-smsiqx-t500x500.jpg'
    const expected = 'image'
    const key = soundcloud.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should write a large artwork at 500 pixels', () => {
    const value = 'https://i1.sndcdn.com/artworks-000067273316-smsiqx-large.jpg'
    const expected = 'https://i1.sndcdn.com/artworks-000067273316-smsiqx-t500x500.jpg'

    expect(soundcloud.getMainUrl(value)).toBe(expected)
  })

  it('should read an avatar as the icon of a user', () => {
    const value = 'https://i1.sndcdn.com/avatars-000012345678-abcdef-t500x500.jpg'
    const expected = 'user'
    const key = soundcloud.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should write a large avatar at 500 pixels', () => {
    const value = 'https://i1.sndcdn.com/avatars-1jBSOhYXPHd4flnl-arz4BA-large.jpg'
    const expected = 'https://i1.sndcdn.com/avatars-1jBSOhYXPHd4flnl-arz4BA-t500x500.jpg'

    expect(soundcloud.getMainUrl(value)).toBe(expected)
  })

  it('should keep a 500 pixel avatar as written', () => {
    const value = 'https://i1.sndcdn.com/avatars-000012345678-abcdef-t500x500.jpg'
    const expected = 'https://i1.sndcdn.com/avatars-000012345678-abcdef-t500x500.jpg'

    expect(soundcloud.getMainUrl(value)).toBe(expected)
  })

  it('should keep an original avatar as written', () => {
    const value = 'https://i1.sndcdn.com/avatars-000012345678-abcdef-original.png'
    const expected = 'https://i1.sndcdn.com/avatars-000012345678-abcdef-original.png'

    expect(soundcloud.getMainUrl(value)).toBe(expected)
  })

  it('should read the stock avatar as a placeholder', () => {
    const value = 'https://a1.sndcdn.com/images/default_avatar_large.png'
    const isPlaceholder = soundcloud.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should write a stock avatar of another size at 500 pixels', () => {
    const value = 'https://a1.sndcdn.com/images/default_avatar_badge.png'
    const expected = 'https://a1.sndcdn.com/images/default_avatar_t500x500.png'

    expect(soundcloud.getMainUrl(value)).toBe(expected)
  })
})
