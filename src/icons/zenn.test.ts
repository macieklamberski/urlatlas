import { describe, expect, it } from 'bun:test'
import { zenn } from './zenn.js'

describe('zenn', () => {
  it('should read the logo as a placeholder', () => {
    const value = 'https://static.zenn.studio/images/logo-only-dark.png'
    const isPlaceholder = zenn.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the logo under a capital path as a placeholder', () => {
    const value = 'https://static.zenn.studio/Images/logo-only-dark.png'
    const isPlaceholder = zenn.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the generic topic image as a placeholder', () => {
    const value = 'https://zenn.dev/images/topic.png'
    const isPlaceholder = zenn.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should not read an uploaded icon', () => {
    const value = 'https://static.zenn.studio/user-upload/avatar/6399678e6b.jpeg'

    expect(zenn.readUrl(value)).toBeUndefined()
  })

  it('should read the letter image of a user without an avatar as a placeholder', () => {
    const value = 'https://zenn-dev.github.io/default-avatars/dark/a.png'
    const isPlaceholder = zenn.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should return undefined for another page on the default avatar host', () => {
    const value = 'https://zenn-dev.github.io/zenn-docs-for-developers/'

    expect(zenn.readUrl(value)).toBeUndefined()
  })
})
