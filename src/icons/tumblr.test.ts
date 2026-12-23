import { describe, expect, it } from 'bun:test'
import { tumblr } from './tumblr.js'

describe('tumblr', () => {
  it('should build the avatar of a blog', () => {
    const value = { blog: 'staff' }
    const expected = 'https://api.tumblr.com/v2/blog/staff/avatar/512'

    expect(tumblr.buildUrl('blog', value)).toBe(expected)
  })

  it('should read a shape image of a blog without an avatar as a placeholder', () => {
    const value = 'https://assets.tumblr.com/images/default_avatar/cube_closed_512.png'
    const isPlaceholder = tumblr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should return undefined for another asset image', () => {
    const value = 'https://assets.tumblr.com/images/logo/logo.png'

    expect(tumblr.readUrl(value)).toBeUndefined()
  })

  it('should build the avatar of the blog of a tag page', () => {
    const value = {
      blog: 'staff',
      tag: 'art',
    }
    const expected = 'https://api.tumblr.com/v2/blog/staff/avatar/512'

    expect(tumblr.buildUrl('tag', value)).toBe(expected)
  })

  it('should build the image of the owner of a posts feed', () => {
    const value = { blog: 'staff' }
    const expected = 'https://api.tumblr.com/v2/blog/staff/avatar/512'

    expect(tumblr.buildUrl('posts', value)).toBe(expected)
  })

  it('should build the image of the owner of a theme-posts feed', () => {
    const value = { blog: 'staff' }
    const expected = 'https://api.tumblr.com/v2/blog/staff/avatar/512'

    expect(tumblr.buildUrl('theme-posts', value)).toBe(expected)
  })

  it('should build the image of the owner of a podcast feed', () => {
    const value = { blog: 'staff' }
    const expected = 'https://api.tumblr.com/v2/blog/staff/avatar/512'

    expect(tumblr.buildUrl('podcast', value)).toBe(expected)
  })
})
