import { describe, expect, it } from 'bun:test'
import { pixelfed } from './pixelfed.js'

describe('pixelfed', () => {
  describe('getFeedUrl', () => {
    it('should build the posts feed of the user a profile page names', () => {
      const value = 'https://example.com/@alice'
      const page = pixelfed.pages.readUrl(value, { isAnyHost: true })
      const expected = 'https://example.com/users/alice.atom'

      expect(pixelfed.feeds.getFeedUrl('posts', { values: page?.values ?? {} })).toBe(expected)
    })
  })
})
