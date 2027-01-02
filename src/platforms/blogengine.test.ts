import { describe, expect, it } from 'bun:test'
import { blogengine } from './blogengine.js'

describe('blogengine', () => {
  describe('pages', () => {
    it('should build the category feed with the file ending of its page', () => {
      const value = 'https://example.com/blog/category/Gardening.aspx'
      const expected = 'https://example.com/blog/category/feed/Gardening.aspx'
      const options = { isAnyHost: true }
      const page = blogengine.pages.readUrl(value, options)
      const feed = blogengine.feeds.getFeedUrl('category', {
        values: page?.values,
        variant: page?.row.variant,
      })

      expect(feed).toBe(expected)
    })

    it('should build the category feed of a page with no file ending', () => {
      const value = 'https://example.com/category/Gardening'
      const expected = 'https://example.com/category/feed/Gardening'
      const options = { isAnyHost: true }
      const page = blogengine.pages.readUrl(value, options)

      expect(blogengine.feeds.getFeedUrl('category', { values: page?.values })).toBe(expected)
    })

    it('should build the comments feed of a post with the file ending of its page', () => {
      const value = 'https://example.com/blog/post/2014/06/05/Winter-sowing.aspx'
      const expected = 'https://example.com/blog/post/feed/2014/06/05/Winter-sowing.aspx'
      const options = { isAnyHost: true }
      const page = blogengine.pages.readUrl(value, options)
      const feed = blogengine.feeds.getFeedUrl('post-comments', {
        values: page?.values,
        variant: page?.row.variant,
      })

      expect(feed).toBe(expected)
    })

    it('should build the feed of the blog for the posts of one month', () => {
      const value = 'https://example.com/blog/2014/06/default.aspx'
      const expected = 'https://example.com/blog/syndication.axd'
      const options = { isAnyHost: true }
      const page = blogengine.pages.readUrl(value, options)

      expect(blogengine.feeds.getFeedUrl('posts', { values: page?.values })).toBe(expected)
    })
  })
})
