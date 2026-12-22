import { describe, expect, it } from 'bun:test'
import { microblog } from './microblog.js'

describe('microblog', () => {
  it('should build the avatar of a user', () => {
    const value = { username: 'manton' }
    const expected = 'https://micro.blog/manton/avatar.jpg'

    expect(microblog.buildUrl('blog', value)).toBe(expected)
  })

  it('should read the blank avatar as a placeholder', () => {
    const value = 'https://micro.blog/images/blank_avatar.png'
    const isPlaceholder = microblog.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the wp.com copy of the blank avatar as a placeholder', () => {
    const value = 'https://i1.wp.com/micro.blog/images/blank_avatar.png?ssl=1'
    const isPlaceholder = microblog.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should not build the blank avatar', () => {
    const value = { username: 'manton' }
    const expected = 'https://micro.blog/manton/avatar.jpg'

    expect(microblog.buildUrl('blog', value)).toBe(expected)
  })

  it('should build the avatar of the blog of a photos page', () => {
    const value = { username: 'vincent' }
    const expected = 'https://micro.blog/vincent/avatar.jpg'

    expect(microblog.buildUrl('photos', value)).toBe(expected)
  })
})
