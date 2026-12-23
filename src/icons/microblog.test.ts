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

  it('should build the avatar of a blog on micro.blog from the host of its posts feed', () => {
    const value = { host: 'news.micro.blog' }
    const expected = 'https://micro.blog/news/avatar.jpg'

    expect(microblog.buildUrl('posts', value)).toBe(expected)
  })

  it('should build the avatar of a blog on micro.blog from the host of its podcast feed', () => {
    const value = { host: 'news.micro.blog' }
    const expected = 'https://micro.blog/news/avatar.jpg'

    expect(microblog.buildUrl('podcast', value)).toBe(expected)
  })

  it('should build the avatar of a blog on micro.blog from the host of its archive feed', () => {
    const value = { host: 'news.micro.blog' }
    const expected = 'https://micro.blog/news/avatar.jpg'

    expect(microblog.buildUrl('archive', value)).toBe(expected)
  })

  it('should build no avatar from a blog on its own domain', () => {
    const value = { host: 'www.example.com' }

    expect(microblog.buildUrl('posts', value)).toBeUndefined()
  })
})
