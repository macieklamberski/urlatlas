import { describe, expect, it } from 'bun:test'
import { naverBlog } from './naverBlog.js'

describe('naverBlog', () => {
  it('should read the share icon as a placeholder', () => {
    const value = 'https://ssl.pstatic.net/static/blog/icon/og_270x270.png'
    const expected = 'placeholder'
    const key = naverBlog.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should keep a profile image with its size', () => {
    const value =
      'https://blogpfthumb-phinf.pstatic.net/MjAyMjAxMTlfMzUg/MDAxNjQyNTUzNzgzNDYw.PNG.alice/Profile.png?type=f204_204'
    const expected =
      'https://blogpfthumb-phinf.pstatic.net/MjAyMjAxMTlfMzUg/MDAxNjQyNTUzNzgzNDYw.PNG.alice/Profile.png?type=f204_204'

    expect(naverBlog.getMainFaviconUrl(value)).toBe(expected)
  })
})
