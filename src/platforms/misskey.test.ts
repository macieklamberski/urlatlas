import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { misskey } from './misskey.js'

const feedValues: Array<string> = [
  'https://example.com/@alice.atom',
  'https://example.com/@alice.rss',
  'https://example.com/@alice.json',
]

const pageCases: Array<PageCase> = [
  [
    'https://misskey.io/@alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice/notes',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice@mastodon.social',
    'profile',
    { username: 'alice@mastodon.social', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@first.last@mastodon.social',
    'profile',
    { username: 'first.last@mastodon.social', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice.rss',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice.json',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice.html',
    'profile',
    { username: 'alice.html', scheme: 'https', host: 'misskey.io' },
  ],
  [
    'https://misskey.io/@alice.atom',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://misskey.io/@alice.ATOM',
    'profile',
    { username: 'alice', scheme: 'https', host: 'misskey.io' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://misskey.io/explore',
  'https://misskey.io/',
  'https://misskey.io/@',
  'https://misskey.io/notes/@alice',
  'not-a-url',
]

describe('misskey', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(misskey.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a profile feed over http', () => {
      const value = 'http://example.com/@alice.atom'

      expect(getMainFeedUrl(value, [misskey])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the atom feed of a profile under a base', () => {
      const params = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const value = misskey.feeds.getFeedUrl('posts', { values: params, format: 'atom' })
      const expected = 'https://example.com/@alice.atom'

      expect(value).toBe(expected)
    })

    it('should build the rss feed of a profile under a base', () => {
      const params = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const value = misskey.feeds.getFeedUrl('posts', { values: params, format: 'rss' })
      const expected = 'https://example.com/@alice.rss'

      expect(value).toBe(expected)
    })

    it('should build the json feed of a profile under a base', () => {
      const params = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const value = misskey.feeds.getFeedUrl('posts', { values: params, format: 'json' })
      const expected = 'https://example.com/@alice.json'

      expect(value).toBe(expected)
    })

    it('should return undefined for a profile feed without a host', () => {
      const value = misskey.feeds.getFeedUrl('posts', {
        values: { username: 'alice' },
        format: 'atom',
      })

      expect(value).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the atom feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/@alice/notes'
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice.atom',
        hint: { key: 'misskey:posts', format: 'atom' },
      }
      const feed = misskey.feeds
        .forSite(value)
        ?.getFeedEntry('posts', { values: { username: 'alice' }, format: 'atom' })

      expect(feed).toEqual(expected)
    })

    it('should build the rss feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/@alice/notes'
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice.rss',
        hint: { key: 'misskey:posts', format: 'rss' },
      }
      const feed = misskey.feeds
        .forSite(value)
        ?.getFeedEntry('posts', { values: { username: 'alice' }, format: 'rss' })

      expect(feed).toEqual(expected)
    })

    it('should build the json feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/@alice/notes'
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice.json',
        hint: { key: 'misskey:posts', format: 'json' },
      }
      const feed = misskey.feeds
        .forSite(value)
        ?.getFeedEntry('posts', { values: { username: 'alice' }, format: 'json' })

      expect(feed).toEqual(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/@alice'
      const params = { username: 'alice' }
      const expected = 'http://example.com/@alice.atom'
      const feedUrl = misskey.feeds
        .forSite(value)
        ?.getFeedUrl('posts', { values: params, format: 'atom' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the host of a remote account in the feed name', () => {
      const value = 'https://example.com/@alice@social.example.org'
      const params = { username: 'alice@social.example.org' }
      const expected = 'https://example.com/@alice@social.example.org.atom'
      const feedUrl = misskey.feeds
        .forSite(value)
        ?.getFeedUrl('posts', { values: params, format: 'atom' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep a dot in the local part of a remote account', () => {
      const value = 'https://example.com/@first.last@social.example.org'
      const params = { username: 'first.last@social.example.org' }
      const expected = 'https://example.com/@first.last@social.example.org.rss'
      const feedUrl = misskey.feeds
        .forSite(value)
        ?.getFeedUrl('posts', { values: params, format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = 'https://example.com/@alice'
      const params = { username: 'alice example' }
      const expected = 'https://example.com/@alice%20example.atom'
      const feedUrl = misskey.feeds
        .forSite(value)
        ?.getFeedUrl('posts', { values: params, format: 'atom' })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for a profile feed without a username', () => {
      const value = 'https://example.com/explore'
      const feedUrl = misskey.feeds.forSite(value)?.getFeedUrl('posts', { format: 'atom' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = misskey.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(misskey.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://misskey.io/@alice.ATOM'
      const options = { isAnyHost: true }
      const page = misskey.pages.readUrl(value, options)

      expect(page?.key).toBe('profile')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = misskey.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
