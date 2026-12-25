import { describe, expect, it } from 'bun:test'
import { mailchimp } from './mailchimp.js'

describe('mailchimp', () => {
  describe('pages', () => {
    it('should build the archive page from the values of its feed', () => {
      const value =
        'https://us17.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789'
      const expected =
        'https://us17.campaign-archive.com/home?u=0123456789abcdef012345678&id=0123456789'
      const feed = mailchimp.feeds.readUrl(value)

      expect(mailchimp.pages.buildUrl('archive', feed?.values ?? {})).toBe(expected)
    })
  })
})
