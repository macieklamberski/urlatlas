import { describe, expect, it } from 'bun:test'
import { diaspora } from './diaspora.js'

describe('diaspora', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on a pod, which nothing in the URL names', () => {
      const value = 'https://example.org/public/alice.atom'

      expect(diaspora.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.org/u/alice'

      expect(diaspora.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the pod of a profile page', () => {
      const value = 'https://example.org/u/alice'
      const params = { username: 'alice' }
      const expected = 'https://example.org/public/alice.atom'
      const pageFeeds = diaspora.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http pod', () => {
      const value = 'http://example.org/people/a6d160218ed02ee7'
      const params = { username: 'alice' }
      const expected = 'http://example.org/public/alice.atom'
      const pageFeeds = diaspora.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep a dot in the username', () => {
      const value = 'https://example.org/u/alice.atom'
      const params = { username: 'alice.atom' }
      const expected = 'https://example.org/public/alice.atom.atom'
      const pageFeeds = diaspora.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a pod', () => {
      const value = 'http://example.org/public/alice.atom'

      expect(diaspora.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
