import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { diaspora } from './diaspora.js'

describe('diaspora', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on a pod, which nothing in the URL names', () => {
      const value = 'https://example.org/public/alice.atom'

      expect(diaspora.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.org/u/alice'

      expect(diaspora.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the pod of a profile page', () => {
      const value = 'https://example.org/u/alice'
      const params = { username: 'alice' }
      const expected = 'https://example.org/public/alice.atom'
      const pageFeeds = diaspora.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should keep the scheme of an http pod', () => {
      const value = 'http://example.org/people/a6d160218ed02ee7'
      const params = { username: 'alice' }
      const expected = 'http://example.org/public/alice.atom'
      const pageFeeds = diaspora.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should keep a dot in the username', () => {
      const value = 'https://example.org/u/alice.atom'
      const params = { username: 'alice.atom' }
      const expected = 'https://example.org/public/alice.atom.atom'
      const pageFeeds = diaspora.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should encode a slash in the username', () => {
      const value = 'https://example.org/u/alice'
      const params = { username: '../alice' }
      const expected = 'https://example.org/public/..%2Falice.atom'
      const pageFeeds = diaspora.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = 'https://example.org/u/alice'
      const params = {}
      const pageFeeds = diaspora.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = { username: 'alice' }

      expect(diaspora.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(diaspora.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a pod', () => {
      const value = 'http://example.org/public/alice.atom'

      expect(getMainFeedUrl(value, [diaspora])).toBeUndefined()
    })
  })
})
