import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { mailchimp } from './mailchimp.js'

const feedClaimValues: Array<string> = [
  'https://us17.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789',
  'https://us4.campaign-archive.com/feed?id=fedcba9876&u=fedcba9876543210fedcba987',
  'http://us17.campaign-archive.com/feed?u=abcdef0123456789abcdef012&id=abcdef0123',
  'https://us17.campaign-archive1.com/feed?u=0123456789abcdef012345678&id=0123456789',
  'https://us17.campaign-archive2.com/feed?u=0123456789abcdef012345678&id=0123456789',
]

const pageCases: Array<PageCase> = [
  [
    'https://us1.campaign-archive.com/?u=abc&id=def',
    'campaign',
    { host: 'us1.campaign-archive.com', userId: 'abc', campaignId: 'def', scheme: 'https' },
  ],
  [
    'https://us1.campaign-archive.com/?u=abc123def456&id=9a8b7c6d5e',
    'campaign',
    {
      host: 'us1.campaign-archive.com',
      userId: 'abc123def456',
      campaignId: '9a8b7c6d5e',
      scheme: 'https',
    },
  ],
  [
    'https://us17.campaign-archive.com/?u=abc123&id=def456&e=xyz',
    'campaign',
    { host: 'us17.campaign-archive.com', userId: 'abc123', campaignId: 'def456', scheme: 'https' },
  ],
  [
    'https://us17.campaign-archive.com/?u=abc123&id=def456',
    'campaign',
    { host: 'us17.campaign-archive.com', userId: 'abc123', campaignId: 'def456', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://us1.campaign-archive.com/home/?u=abc&id=def',
    'archive',
    { host: 'us1.campaign-archive.com', userId: 'abc', listId: 'def', scheme: 'https' },
  ],
  [
    'https://us1.campaign-archive.com/home/?u=abc123def456&id=0f1e2d3c4b',
    'archive',
    {
      host: 'us1.campaign-archive.com',
      userId: 'abc123def456',
      listId: '0f1e2d3c4b',
      scheme: 'https',
    },
  ],
  [
    'https://us17.campaign-archive.com/home/?u=abc123&id=def456',
    'archive',
    { host: 'us17.campaign-archive.com', userId: 'abc123', listId: 'def456', scheme: 'https' },
  ],
  [
    'https://us1.campaign-archive.com/home/?u=abc&id=def%23x',
    'archive',
    { host: 'us1.campaign-archive.com', userId: 'abc', listId: 'def#x', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://us1.campaign-archive.com/home/?u=abc',
  'https://example.com/',
  'https://us17.campaign-archive.com/?u=abc123',
  'https://us17.campaign-archive.com/',
  'https://example.com/?u=abc123&id=def456',
  'not-a-url',
]

describe('mailchimp', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the archive hint of %s', (value) => {
      const exactRead = mailchimp.feeds.readUrl(value)

      const expected: FeedHint = { key: 'mailchimp:archive' }

      expect(mailchimp.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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
        'https://us17.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789'

      expect(mailchimp.feeds.getFeedUrl('archive', { values: value })).toBe(expected)
    })

    it('should return undefined for the archive feed without a host', () => {
      const value = {
        userId: '0123456789abcdef012345678',
        listId: '0123456789',
      }

      expect(mailchimp.feeds.getFeedUrl('archive', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the archive feed on the host of an archive page', () => {
      const value =
        'https://us17.campaign-archive.com/home/?u=0123456789abcdef012345678&id=0123456789'
      const params = {
        userId: '0123456789abcdef012345678',
        listId: '0123456789',
      }
      const expected =
        'https://us17.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789'
      const feedUrl = mailchimp.feeds.forSite(value)?.getFeedUrl('archive', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://us17.campaign-archive.com/?u=0123456789abcdef012345678&id=abcdef0123'
      const params = {
        userId: '0123456789abcdef012345678',
        listId: '0123456789',
      }
      const expected =
        'http://us17.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789'
      const feedUrl = mailchimp.feeds.forSite(value)?.getFeedUrl('archive', { values: params })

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
        uri: 'https://us17.campaign-archive.com/feed?u=0123456789abcdef012345678&id=0123456789',
        hint: { key: 'mailchimp:archive' },
      }
      const feedEntry = mailchimp.feeds.forSite(value)?.getFeedEntry('archive', { values: params })

      expect(feedEntry).toEqual(expected)
    })

    it('should return undefined for the archive feed without the list id', () => {
      const value = 'https://us17.campaign-archive.com/?u=0123456789abcdef012345678&id=abcdef0123'
      const params = { userId: '0123456789abcdef012345678' }
      const feedUrl = mailchimp.feeds.forSite(value)?.getFeedUrl('archive', { values: params })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(mailchimp.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep an archive feed with the list id first', () => {
      const value =
        'https://us4.campaign-archive.com/feed?u=fedcba9876543210fedcba987&id=fedcba9876'

      expect(getMainFeedUrl(value, [mailchimp])).toBe(value)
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

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = mailchimp.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(mailchimp.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://us1.campaign-archive.com/Home/?u=abc&id=def'
      const page = mailchimp.pages.readUrl(value)

      expect(page?.key).toBe('archive')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = mailchimp.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
