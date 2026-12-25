import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { wordpress } from './wordpress.js'

describe('wordpress', () => {
  describe('getFeedSpellings', () => {
    it('should return the comments feed of a hypotheses.org post from its page values', () => {
      const value = 'https://dave.hypotheses.org/1009'
      const expected: FeedSpellings = {
        uri: [
          'https://dave.hypotheses.org/1009/feed/',
          'https://dave.hypotheses.org/1009/?feed=rss',
          'https://dave.hypotheses.org/1009/feed/rss2/',
          'https://dave.hypotheses.org/1009/?feed=rss2',
        ],
        hint: {
          key: 'wordpress:post-comments',
          format: 'rss',
        },
      }
      const page = wordpress.pages.readUrl(value)
      const spellings = wordpress.feeds.getFeedSpellings('post-comments', {
        values: page?.values,
        format: 'rss',
      })

      expect(spellings).toEqual(expected)
    })

    it('should list no spelling behind the page number of a date archive page', () => {
      const value = 'https://example.wordpress.com/2024/05/page/2/'
      const values = wordpress.pages.readUrl(value)?.values
      const expected: FeedSpellings = {
        uri: [
          'https://example.wordpress.com/2024/05/feed/atom/',
          'https://example.wordpress.com/2024/05/?feed=atom',
        ],
        hint: { key: 'wordpress:date-archive', format: 'atom' },
      }

      expect(wordpress.feeds.getFeedSpellings('date-archive', { values, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('pages', () => {
    it('should build the feed of the nested category a later page names', () => {
      const value = 'https://example.wordpress.com/category/news/local/page/2/'
      const page = wordpress.pages.readUrl(value)
      const expected = 'https://example.wordpress.com/category/news/local/feed/'
      const feedUrl = wordpress.feeds.getFeedUrl('category', {
        values: page?.values ?? {},
        format: 'rss',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the comments feed of the post an AMP page names', () => {
      const value = 'https://example.wordpress.com/2024/05/a-post/amp/'
      const page = wordpress.pages.readUrl(value)
      const expected = 'https://example.wordpress.com/2024/05/a-post/feed/'
      const feedUrl = wordpress.feeds.getFeedUrl('post-comments', {
        values: page?.values ?? {},
        format: 'rss',
      })

      expect(feedUrl).toBe(expected)
    })
  })
})
