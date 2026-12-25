import { describe, expect, it } from 'bun:test'
import { pixelfed } from './pixelfed.js'

describe('pixelfed', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on an instance, which nothing in the URL names', () => {
      const value = 'https://example.com/users/alice.atom'

      expect(pixelfed.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/alice'

      expect(pixelfed.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the instance of a profile page', () => {
      const value = 'https://example.com/alice'
      const params = { username: 'alice' }
      const expected = 'https://example.com/users/alice.atom'
      const pageFeeds = pixelfed.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http instance', () => {
      const value = 'http://example.com/users/alice'
      const params = { username: 'alice' }
      const expected = 'http://example.com/users/alice.atom'
      const pageFeeds = pixelfed.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep a dot in the username', () => {
      const value = 'https://example.com/bob.photo'
      const params = { username: 'bob.photo' }
      const expected = 'https://example.com/users/bob.photo.atom'
      const pageFeeds = pixelfed.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on an instance', () => {
      const value = 'http://example.com/users/alice.atom'

      expect(pixelfed.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
