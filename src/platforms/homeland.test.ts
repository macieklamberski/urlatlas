import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { homeland } from './homeland.js'

describe('homeland', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a topics feed, which nothing in the URL names', () => {
      const value = 'https://example.org/topics/feed'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node feed, which nothing in the URL names', () => {
      const value = 'https://example.org/topics/node41/feed'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topics page', () => {
      const value = 'https://example.org/topics'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the topics feed on the forum of a page', () => {
      const value = 'https://example.org/topics'
      const expected = 'https://example.org/topics/feed'
      const pageFeeds = homeland.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('topics')).toBe(expected)
    })

    it('should build the feed of a node on the forum of a page', () => {
      const value = 'https://example.org/topics/node41'
      const params = { node: '41' }
      const expected = 'https://example.org/topics/node41/feed'
      const pageFeeds = homeland.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('node', params)).toBe(expected)
    })

    it('should keep the scheme of an http forum', () => {
      const value = 'http://example.org/topics/node41'
      const expected = 'http://example.org/topics/feed'
      const pageFeeds = homeland.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('topics')).toBe(expected)
    })

    it('should return undefined for the node feed without a node', () => {
      const value = 'https://example.org/topics/node41'
      const params = {}
      const pageFeeds = homeland.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('node', params)).toBeUndefined()
    })

    it('should return undefined for the topics feed without a page', () => {
      expect(homeland.feeds.getFeedUrl('topics')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(homeland.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a topics feed on a forum', () => {
      const value = 'http://example.org/topics/feed'

      expect(getMainFeedUrl(value, [homeland])).toBeUndefined()
    })
  })
})
