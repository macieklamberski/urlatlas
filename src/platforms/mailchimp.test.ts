import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { mailchimp } from './mailchimp.js'

const claimedValues: Array<string> = [
  'https://us17.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789',
  'https://us4.campaign-archive.com/feed?id=fedcba9876&u=fedcba9876543210fedcba987',
  'http://us17.campaign-archive.com/feed?u=abcdef0123456789abcdef012&id=abcdef0123',
  'https://us17.campaign-archive1.com/feed?u=0123456789abcdef012345678&id=0123456789',
  'https://us17.campaign-archive2.com/feed?u=0123456789abcdef012345678&id=0123456789',
]

describe('mailchimp', () => {
  describe('getFeedHint', () => {
    it.each(claimedValues)('should return the archive hint of %s', (value) => {
      const expected: FeedHint = { key: 'mailchimp:archive' }

      expect(mailchimp.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an archive page', () => {
      const value =
        'https://us17.campaign-archive.com/home/?u=0123456789abcdef012345678&id=0123456789'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a campaign page', () => {
      const value = 'https://us17.campaign-archive.com/?u=0123456789abcdef012345678&id=0123456789'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed without the list id', () => {
      const value = 'https://us17.campaign-archive.com/feed?u=0123456789abcdef012345678'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed without the user id', () => {
      const value = 'https://us17.campaign-archive.com/feed?id=0123456789'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value =
        'https://www.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value =
        'https://mail.us17.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a numbered domain Mailchimp does not serve', () => {
      const value =
        'https://us17.campaign-archive3.com/feed?u=0123456789abcdef012345678&id=0123456789'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed?u=0123456789abcdef012345678&id=0123456789'

      expect(mailchimp.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the archive feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'us17.campaign-archive.com',
        userId: '0123456789abcdef012345678',
        listId: '0123456789',
      }
      const expected =
        'https://us17.campaign-archive.com/feed?id=0123456789&u=0123456789abcdef012345678'

      expect(mailchimp.feeds.getFeedUrl('archive', value)).toBe(expected)
    })

    it('should return undefined for the archive feed without a host', () => {
      const value = {
        userId: '0123456789abcdef012345678',
        listId: '0123456789',
      }

      expect(mailchimp.feeds.getFeedUrl('archive', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the archive feed on the host of an archive page', () => {
      const value =
        'https://us17.campaign-archive.com/home/?u=0123456789abcdef012345678&id=0123456789'
      const params = {
        userId: '0123456789abcdef012345678',
        listId: '0123456789',
      }
      const expected =
        'https://us17.campaign-archive.com/feed?id=0123456789&u=0123456789abcdef012345678'
      const feedUrl = mailchimp.feeds.forUrl(value)?.getFeedUrl('archive', params)

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://us17.campaign-archive.com/?u=0123456789abcdef012345678&id=abcdef0123'
      const params = {
        userId: '0123456789abcdef012345678',
        listId: '0123456789',
      }
      const expected =
        'http://us17.campaign-archive.com/feed?id=0123456789&u=0123456789abcdef012345678'
      const feedUrl = mailchimp.feeds.forUrl(value)?.getFeedUrl('archive', params)

      expect(feedUrl).toBe(expected)
    })

    it('should return the archive feed with its hint', () => {
      const value =
        'https://us17.campaign-archive.com/home/?u=0123456789abcdef012345678&id=0123456789'
      const params = {
        userId: '0123456789abcdef012345678',
        listId: '0123456789',
      }
      const expected: FeedEntry = {
        uri: 'https://us17.campaign-archive.com/feed?id=0123456789&u=0123456789abcdef012345678',
        hint: { key: 'mailchimp:archive' },
      }
      const feedEntry = mailchimp.feeds.forUrl(value)?.getFeedEntry('archive', params)

      expect(feedEntry).toEqual(expected)
    })

    it('should return undefined for the archive feed without the list id', () => {
      const value = 'https://us17.campaign-archive.com/?u=0123456789abcdef012345678&id=abcdef0123'
      const params = { userId: '0123456789abcdef012345678' }
      const feedUrl = mailchimp.feeds.forUrl(value)?.getFeedUrl('archive', params)

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(mailchimp.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an archive feed with the list id first', () => {
      const value =
        'https://us4.campaign-archive.com/feed?id=fedcba9876&u=fedcba9876543210fedcba987'

      expect(getMainFeedUrl(value, [mailchimp])).toBeUndefined()
    })

    it('should return undefined for an archive page', () => {
      const value =
        'https://us17.campaign-archive.com/home/?u=0123456789abcdef012345678&id=0123456789'

      expect(getMainFeedUrl(value, [mailchimp])).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed?u=0123456789abcdef012345678&id=0123456789'

      expect(getMainFeedUrl(value, [mailchimp])).toBeUndefined()
    })
  })
})
