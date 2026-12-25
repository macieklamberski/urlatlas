import { describe, expect, it } from 'bun:test'
import { bloggang } from './bloggang.js'

describe('bloggang', () => {
  describe('getFeedUrl', () => {
    it('should build the posts feed from a post page that writes its own scheme', () => {
      const value = 'https://www.bloggang.com/viewblog.php?id=nescoffee'
      const expected = 'https://nescoffee.bloggang.com/rss'
      const page = bloggang.pages.readUrl(value)

      expect(bloggang.feeds.getFeedUrl('posts', { values: page?.values })).toBe(expected)
    })
  })
})
