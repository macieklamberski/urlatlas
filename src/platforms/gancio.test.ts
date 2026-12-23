import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { gancio } from './gancio.js'

const feedValues: Array<string> = [
  'https://example.com/feed/rss',
  'https://example.com/feed/rss/tag/music',
  'https://example.com/events/feed/rss/place/12',
  'https://example.com/feed/rss/collection/Concerts',
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.org/', 'site', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/event/book-fair', 'site', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/tag/book%20fair',
    'tag',
    { tag: 'book fair', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/place/27/Town%20Hall',
    'place',
    { place: '27', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/collection/Music',
    'collection',
    { collection: 'Music', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/events/tag/music',
    'tag',
    { tag: 'music', scheme: 'https', host: 'example.org', base: ['events'] },
  ],
  ['https://example.org/gancio-events.es.js', 'script', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/events/gancio-events.es.js',
    'script',
    { scheme: 'https', host: 'example.org', base: ['events'] },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  ['https://example.org/Custom_CSS', 'stylesheet', { scheme: 'https', host: 'example.org' }],
  ['https://example.org//custom_css', 'stylesheet', { scheme: 'https', host: 'example.org' }],
]

const feedPageCases: Array<PageCase> = [
  [
    'https://example.com/feed/rss/tag/music',
    'tag',
    {
      tag: 'music',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/rss/place/12',
    'place',
    {
      place: '12',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/rss/collection/Concerts',
    'collection',
    {
      collection: 'Concerts',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  ['https://example.com/feed/rss', 'site', { scheme: 'https', host: 'example.com' }],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/feed/rss/tag/music', 'https://example.com/tag/music'],
  ['https://example.com/feed/rss/place/12', 'https://example.com/place/12'],
  ['https://example.com/feed/rss/collection/Concerts', 'https://example.com/collection/Concerts'],
  ['https://example.com/feed/rss/tag/music/', 'https://example.com/tag/music'],
  ['https://example.com/feed/rss/place/12/', 'https://example.com/place/12'],
  ['https://example.com/feed/rss/collection/Concerts/', 'https://example.com/collection/Concerts'],
]

describe('gancio', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(gancio.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the site feed under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/rss'

      expect(gancio.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'music',
      }
      const expected = 'https://example.com/feed/rss/tag/music'

      expect(gancio.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a place', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        place: '12',
      }
      const expected = 'https://example.com/feed/rss/place/12'

      expect(gancio.feeds.getFeedUrl('place', { values: value })).toBe(expected)
    })

    it('should build the feed of a collection', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        collection: 'Concerts',
      }
      const expected = 'https://example.com/feed/rss/collection/Concerts'

      expect(gancio.feeds.getFeedUrl('collection', { values: value })).toBe(expected)
    })

    it('should build the site feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['events'],
      }
      const expected = 'https://example.com/events/feed/rss'

      expect(gancio.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/feed/rss'

      expect(gancio.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a tag with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'music',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/rss/tag/music',
        hint: { key: 'gancio:tag' },
      }

      expect(gancio.feeds.getFeedEntry('tag', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of an event page', () => {
      const value = 'https://example.com/event/concert'
      const expected = 'https://example.com/feed/rss'
      const pageFeeds = gancio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/tag/music'
      const params = { tag: 'music' }
      const expected = 'http://example.org/feed/rss/tag/music'
      const pageFeeds = gancio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should build under the root given for a page below a base path', () => {
      const value = 'https://example.com/events/tag/music'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['events'],
      }
      const expected = 'https://example.com/events/feed/rss'
      const pageFeeds = gancio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/feed/rss'

      expect(getMainFeedUrl(value, [gancio])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(gancio.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expect(gancio.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(gancio.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should read the custom stylesheet as the root of its install', () => {
      const value = 'https://example.com/events/custom_css'
      const options = { isAnyHost: true }
      const expected = {
        scheme: 'https',
        host: 'example.com',
        base: ['events'],
      }
      const page = gancio.pages.readUrl(value, options)

      expect(page?.key).toBe('stylesheet')
      expect(page?.values).toEqual(expected)
    })

    it('should read a place page under the root given', () => {
      const value = 'https://example.com/events/place/12/town-hall'
      const options = { base: ['events'] }
      const expected = {
        place: '12',
        scheme: 'https',
        host: 'example.com',
        base: ['events'],
      }

      const page = gancio.pages.readUrl(value, options)

      expect(page?.values).toEqual(expected)
    })

    it('should return undefined for a page outside the root given', () => {
      const value = 'https://example.com/other'
      const options = { base: ['events'] }

      expect(gancio.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/Tag/book%20fair'
      const options = { isAnyHost: true }
      const page = gancio.pages.readUrl(value, options)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          expectRead(gancio.pages, [value, key, params], true, { isAnyHost: true })
        },
      )
    })
  })
})
