import { describe, expect, it } from 'bun:test'
import { mobilizon } from './mobilizon.js'

describe('mobilizon', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a group feed on an instance, which nothing in the URL names', () => {
      const value = 'https://example.org/@group/feed/atom'

      expect(mobilizon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the instance feed', () => {
      const value = 'https://example.org/feed/instance/atom'

      expect(mobilizon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'https://example.org/@group'

      expect(mobilizon.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the group feed on the instance of a group page', () => {
      const value = 'https://example.org/@group/events'
      const params = { group: 'group' }
      const expected = 'https://example.org/@group/feed/atom'
      const pageFeeds = mobilizon.forSite(value)

      expect(pageFeeds?.getFeedUrl('group', { values: params })).toBe(expected)
    })

    it('should build the instance feed on the instance of a group page', () => {
      const value = 'https://example.org/@group/events'
      const expected = 'https://example.org/feed/instance/atom'
      const pageFeeds = mobilizon.forSite(value)

      expect(pageFeeds?.getFeedUrl('instance')).toBe(expected)
    })

    it('should keep the scheme of an http instance', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/feed/instance/atom'
      const pageFeeds = mobilizon.forSite(value)

      expect(pageFeeds?.getFeedUrl('instance')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a group feed on an instance', () => {
      const value = 'http://example.org/@group/feed/atom'

      expect(mobilizon.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
