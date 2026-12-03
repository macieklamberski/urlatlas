import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { castopod } from './castopod.js'

const feedValues: Array<string> = [
  'https://example.com/@alice/feed.xml',
  'https://example.com/podcasts/@alice/feed.xml',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.org/@podcast',
    'podcast',
    { handle: 'podcast', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/@podcast/episodes/first-episode',
    'podcast',
    { handle: 'podcast', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/podcasts/@podcast/feed.xml',
    'podcast',
    { handle: 'podcast', scheme: 'https', host: 'example.org', base: ['podcasts'] },
  ],
  ['https://example.org/themes/colors', 'colors', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/podcasts/themes/colors',
    'colors',
    { scheme: 'https', host: 'example.org', base: ['podcasts'] },
  ],
  [
    'https://example.org/%40podcast',
    'podcast',
    { handle: 'podcast', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.org/@alice@example.com',
  'https://example.org/',
  'not-a-url',
]

describe('castopod', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(castopod.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        handle: 'alice',
      }
      const expected = 'https://example.com/@alice/feed.xml'

      expect(castopod.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the feed of a podcast under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['podcasts'],
        handle: 'alice',
      }
      const expected = 'https://example.com/podcasts/@alice/feed.xml'

      expect(castopod.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['podcasts'],
        handle: 'alice',
      }
      const expected = 'https://example.com/podcasts/@alice/feed.xml'

      expect(castopod.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        handle: 'alice',
      }
      const expected = 'http://example.org/@alice/feed.xml'

      expect(castopod.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a host', () => {
      const value = { handle: 'alice' }

      expect(castopod.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the podcast feed without a handle', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(castopod.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a podcast with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        handle: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice/feed.xml',
        hint: { key: 'castopod:podcast' },
      }

      expect(castopod.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the feed at the origin of a podcast page', () => {
      const value = 'https://example.com/@alice/episodes'
      const expected = 'https://example.com/@alice/feed.xml'
      const feedUrl = castopod.feeds
        .forSite(value)
        ?.getFeedUrl('podcast', { values: { handle: 'alice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/@alice'
      const expected = 'http://example.org/@alice/feed.xml'
      const feedUrl = castopod.feeds
        .forSite(value)
        ?.getFeedUrl('podcast', { values: { handle: 'alice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the podcast feed without a handle', () => {
      const value = 'https://example.com/@alice'
      const feedUrl = castopod.feeds.forSite(value)?.getFeedUrl('podcast')

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a podcast feed over http', () => {
      const value = 'http://example.com/@alice/feed.xml'

      expect(getMainFeedUrl(value, [castopod])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = castopod.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(castopod.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/Themes/colors'
      const options = { isAnyHost: true }
      const page = castopod.pages.readUrl(value, options)

      expect(page?.key).toBe('colors')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
