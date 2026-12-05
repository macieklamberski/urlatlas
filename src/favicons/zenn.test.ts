import { describe, expect, it } from 'bun:test'
import { zenn } from './zenn.js'

describe('zenn', () => {
  it('should read the logo as a placeholder', () => {
    const value = 'https://static.zenn.studio/images/logo-only-dark.png'
    const expected = 'placeholder'
    const key = zenn.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should read the logo under a capital path as a placeholder', () => {
    const value = 'https://static.zenn.studio/Images/logo-only-dark.png'
    const expected = 'placeholder'
    const key = zenn.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should read the generic topic image as a placeholder', () => {
    const value = 'https://zenn.dev/images/topic.png'
    const expected = 'placeholder'
    const key = zenn.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should not read an uploaded icon', () => {
    const value = 'https://static.zenn.studio/user-upload/avatar/6399678e6b.jpeg'

    expect(zenn.readUrl(value)).toBeUndefined()
  })
})
