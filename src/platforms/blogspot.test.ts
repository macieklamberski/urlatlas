import { describe, expect, it } from 'bun:test'
import { getMainSiteUrl } from '../utils/feeds.js'
import { blogspot } from './blogspot.js'

describe('blogspot', () => {
  describe('getMainSiteUrl', () => {
    it('should keep an empty query of a page as written', () => {
      const value = 'http://example.blogspot.de/2020/01/post.html?'
      const expected = 'http://example.blogspot.com/2020/01/post.html?'

      expect(getMainSiteUrl(value, [blogspot])).toBe(expected)
    })

    it('should return undefined for a page with credentials in its URL', () => {
      const value = 'http://alice:secret@example.blogspot.de/2020/01/post.html'

      expect(getMainSiteUrl(value, [blogspot])).toBeUndefined()
    })

    it('should write a page on a country domain under http on blogspot.com', () => {
      const value = 'http://example.blogspot.de/2020/01/post.html?m=1#comments'
      const expected = 'http://example.blogspot.com/2020/01/post.html?m=1#comments'

      expect(getMainSiteUrl(value, [blogspot])).toBe(expected)
    })

    it('should keep a page already on its main host', () => {
      const value = 'https://example.blogspot.com/2020/01/post.html'

      expect(getMainSiteUrl(value, [blogspot])).toBe(value)
    })

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.example.blogspot.com/2020/01/post.html'
      const expected = 'http://example.blogspot.com/2020/01/post.html'

      expect(getMainSiteUrl(value, [blogspot])).toBe(expected)
    })

    it('should return undefined for a nested host', () => {
      const value = 'https://help.example.blogspot.com/'

      expect(getMainSiteUrl(value, [blogspot])).toBeUndefined()
    })
  })
})
