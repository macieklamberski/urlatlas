import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { spreaker } from './spreaker.js'

const feedClaimUrls = [
  'https://www.spreaker.com/show/12345/episodes/feed',
  'http://www.spreaker.com/show/12345/episodes/feed',
  'https://www.spreaker.com/show/12345/episodes/feed/items/3',
  'https://www.spreaker.com/user/7251878/episodes/feed',
]

const edgeFeedClaimUrls = [
  'https://spreaker.com/show/12345/episodes/feed',
  'http://spreaker.com/user/9560906/episodes/feed',
  'https://spreaker.com/show/12345/episodes/feed/items/1',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.spreaker.com/show/12345/episodes/feed',
    'http://www.spreaker.com/show/12345/episodes/feed',
  ],
  [
    'http://www.spreaker.com/user/8960064/episodes/feed',
    'http://www.spreaker.com/user/8960064/episodes/feed',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://spreaker.com/show/12345/episodes/feed',
    'https://www.spreaker.com/show/12345/episodes/feed',
  ],
  [
    'https://spreaker.com/show/12345/episodes/feed/items/1',
    'https://www.spreaker.com/show/12345/episodes/feed/items/1',
  ],
  [
    'http://spreaker.com/user/9560906/episodes/feed',
    'http://www.spreaker.com/user/9560906/episodes/feed',
  ],
]

const feedMainUrls = [
  'https://www.spreaker.com/show/12345/episodes/feed',
  'https://www.spreaker.com/show/12345/episodes/feed/items/3',
  'https://www.spreaker.com/user/7251878/episodes/feed',
]

const feedLeftAloneUrls = [
  'https://www.spreaker.com/show/12345/episodes',
  'https://example.com/show/12345/episodes/feed',
  'https://www.spreaker.com/user/7251878/episodes/feed/',
]

const pageCases: Array<PageCase> = [
  ['https://www.spreaker.com/podcast/my-show--12345', 'show', { slug: 'my-show', showId: '12345' }],
  ['https://www.spreaker.com/show/12345', 'show', { showId: '12345' }],
  [
    'https://www.spreaker.com/podcast/spreaker-live-show--1433865',
    'show',
    { slug: 'spreaker-live-show', showId: '1433865' },
  ],
  [
    'https://www.spreaker.com/podcast/spreaker-live-show--1433865/episodes/456',
    'show',
    { slug: 'spreaker-live-show', showId: '1433865' },
  ],
  ['https://www.spreaker.com/show/1433865', 'show', { showId: '1433865' }],
  ['https://www.spreaker.com/show/1433865/episodes', 'show', { showId: '1433865' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://spreaker.com/podcast/my-show--12345', 'show', { slug: 'my-show', showId: '12345' }],
  [
    'https://www.spreaker.com/Podcast/spreaker-live-show--1433865',
    'show',
    { slug: 'spreaker-live-show', showId: '1433865' },
  ],
  ['https://www.spreaker.com/Show/1433865', 'show', { showId: '1433865' }],
]

const refusedPageValues: Array<string> = [
  'https://www.spreaker.com/',
  'https://example.com/show/12345',
  'https://spreaker.com',
  'https://example.com',
  'https://example.com/',
  'https://www.spreaker.com/podcast/my-show',
  'https://www.spreaker.com/podcast/my-show--12345x',
  'not-a-url',
]

describe('spreaker', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the podcast hint of %s', (value) => {
      expectFeedHint(spreaker, [value, { key: 'spreaker:podcast' }], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://www.spreaker.com/show/12345/episodes'

      expect(spreaker.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.spreaker.com/podcast/my-show--12345'

      expect(spreaker.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the items path without a count', () => {
      const value = 'https://www.spreaker.com/show/12345/episodes/feed/items'

      expect(spreaker.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/show/12345/episodes/feed'

      expect(spreaker.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the show id', () => {
      const value = 'https://www.spreaker.com/show/my-show/episodes/feed'

      expect(spreaker.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimUrls)('should return the podcast hint of %s', (value) => {
        expectFeedHint(spreaker, [value, { key: 'spreaker:podcast' }], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show', () => {
      const value = { showId: '12345' }
      const expected = 'https://www.spreaker.com/show/12345/episodes/feed'

      expect(spreaker.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a word in place of the show id', () => {
      const value = { showId: 'my-show' }

      expect(spreaker.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the podcast feed without a show id', () => {
      const value = {}

      expect(spreaker.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(spreaker, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(spreaker, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [spreaker])).toBeUndefined()
    })

    it('should return undefined for a word in place of the show id on the apex host', () => {
      const value = 'https://spreaker.com/show/my-show/episodes/feed'

      expect(getMainFeedUrl(value, [spreaker])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(spreaker, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(spreaker.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(spreaker.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.spreaker.com/Podcast/my-show--12345'
      const page = spreaker.pages.readUrl(value)

      expect(page?.key).toBe('show')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(spreaker.pages, [value, key, params], true)
      })
    })
  })
})
