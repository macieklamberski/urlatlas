import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { webtoons } from './webtoons.js'

const feedClaimValues: Array<string> = [
  'https://www.webtoons.com/en/challenge/example-series/rss?title_no=97265',
  'https://www.webtoons.com/en/drama/example-series/rss?title_no=1049',
  'https://www.webtoons.com/ja/challenge/example-series/rss?title_no=97265',
  'https://www.webtoons.com/id/fantasy/example-series/rss?title_no=722',
  'https://www.webtoons.com/zh-hant/challenge/%E8%97%8D%E6%9C%88/rss?title_no=681146',
  'https://sg.webtoons.com/en/challenge/example-series/rss?title_no=194154',
  'https://us.webtoons.com/en/romance/example-series/rss?title_no=2921',
]

const edgeFeedClaimValues: Array<string> = [
  'https://webtoons.com/en/challenge/example-series/rss?title_no=741756',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://sg.webtoons.com/en/challenge/example-series/rss?title_no=194154',
    'https://www.webtoons.com/en/challenge/example-series/rss?title_no=194154',
  ],
  [
    'https://us.webtoons.com/en/romance/example-series/rss?title_no=2921',
    'https://www.webtoons.com/en/romance/example-series/rss?title_no=2921',
  ],
  [
    'http://www.webtoons.com/en/challenge/example-series/rss?title_no=741756',
    'https://www.webtoons.com/en/challenge/example-series/rss?title_no=741756',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://webtoons.com/en/challenge/example-series/rss?title_no=741756',
    'https://www.webtoons.com/en/challenge/example-series/rss?title_no=741756',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.webtoons.com/en/fantasy/example-series/list?title_no=95',
    'series',
    {
      host: 'www.webtoons.com',
      language: 'en',
      genre: 'fantasy',
      name: 'example-series',
      titleNo: '95',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/en/fantasy/example-series/episode-1/viewer?title_no=95&episode_no=1',
    'series',
    {
      host: 'www.webtoons.com',
      language: 'en',
      genre: 'fantasy',
      name: 'example-series',
      episode: 'episode-1',
      titleNo: '95',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/es/canvas/example-series/list?title_no=803012',
    'canvas',
    {
      host: 'www.webtoons.com',
      language: 'es',
      name: 'example-series',
      titleNo: '803012',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/en/canvas/example-series/episode-1/viewer?title_no=803012&episode_no=1',
    'canvas',
    {
      host: 'www.webtoons.com',
      language: 'en',
      name: 'example-series',
      episode: 'episode-1',
      titleNo: '803012',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/ja/action/example-series/list?title_no=11058',
    'series',
    {
      host: 'www.webtoons.com',
      language: 'ja',
      genre: 'action',
      name: 'example-series',
      titleNo: '11058',
      scheme: 'https',
    },
  ],
  [
    'https://m.webtoons.com/en/fantasy/example-series/list?title_no=95',
    'series',
    {
      host: 'm.webtoons.com',
      language: 'en',
      genre: 'fantasy',
      name: 'example-series',
      titleNo: '95',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/en/canvas/example-series/list?title_no=803012',
    'canvas',
    {
      host: 'www.webtoons.com',
      language: 'en',
      name: 'example-series',
      titleNo: '803012',
      scheme: 'https',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.webtoons.com/en/fantasy/example-series/list/?title_no=95',
    'series',
    {
      host: 'www.webtoons.com',
      language: 'en',
      genre: 'fantasy',
      name: 'example-series',
      titleNo: '95',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.webtoons.com/xx/fantasy/example-series/list?title_no=95',
  'https://www.webtoons.com/en/fantasy/example-series/list',
  'https://www.webtoons.com/en/fantasy/example-series/list?title_no=abc',
  'https://www.webtoons.com/en/genres/fantasy',
  'https://www.webtoons.com/en/',
  'https://example.com/en/fantasy/example-series/list?title_no=95',
  'not-a-url',
]

describe('webtoons', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the series hint of %s', (value) => {
      const exactRead = webtoons.feeds.readUrl(value)

      const expected: FeedHint = { key: 'webtoons:series' }

      expect(webtoons.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a feed under a segment that is no language', () => {
      const value = 'https://www.webtoons.com/xx/challenge/example-series/rss?title_no=97265'

      expect(webtoons.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a series page', () => {
      const value = 'https://www.webtoons.com/en/challenge/example-series/list?title_no=97265'

      expect(webtoons.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a title number', () => {
      const value = 'https://www.webtoons.com/en/challenge/example-series/rss'

      expect(webtoons.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/en/challenge/example-series/rss?title_no=97265'

      expect(webtoons.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a title number that is not digits', () => {
      const value = 'https://www.webtoons.com/en/challenge/example-series/rss?title_no=latest'

      expect(webtoons.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimValues)('should return the series hint of %s', (value) => {
        const expected: FeedHint = { key: 'webtoons:series' }

        expect(webtoons.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a series', () => {
      const value = {
        language: 'en',
        genre: 'challenge',
        name: 'example-series',
        titleNo: '97265',
      }
      const expected = 'https://www.webtoons.com/en/challenge/example-series/rss?title_no=97265'

      expect(webtoons.feeds.getFeedUrl('series', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII series name with a space', () => {
      const value = {
        language: 'zh-hant',
        genre: 'challenge',
        name: '藍月 下',
        titleNo: '681146',
      }
      const expected =
        'https://www.webtoons.com/zh-hant/challenge/%E8%97%8D%E6%9C%88%20%E4%B8%8B/rss?title_no=681146'

      expect(webtoons.feeds.getFeedUrl('series', { values: value })).toBe(expected)
    })

    it('should build the challenge feed of a Canvas series', () => {
      const value = {
        language: 'en',
        genre: 'canvas',
        name: 'example-series',
        titleNo: '803012',
      }
      const expected = 'https://www.webtoons.com/en/challenge/example-series/rss?title_no=803012'

      expect(webtoons.feeds.getFeedUrl('series', { values: value, variant: 'canvas' })).toBe(
        expected,
      )
    })

    it('should return undefined for a segment that is no language', () => {
      const value = {
        language: 'xx',
        genre: 'challenge',
        name: 'example-series',
        titleNo: '97265',
      }

      expect(webtoons.feeds.getFeedUrl('series', { values: value })).toBeUndefined()
    })

    it('should return undefined for a series without a title number', () => {
      const value = {
        language: 'en',
        genre: 'challenge',
        name: 'example-series',
      }

      expect(webtoons.feeds.getFeedUrl('series', { values: value })).toBeUndefined()
    })

    it('should return undefined for a title number that is not digits', () => {
      const value = {
        language: 'en',
        genre: 'challenge',
        name: 'example-series',
        titleNo: 'latest',
      }

      expect(webtoons.feeds.getFeedUrl('series', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a series with its hint', () => {
      const value = {
        language: 'en',
        genre: 'drama',
        name: 'example-series',
        titleNo: '1049',
      }
      const expected: FeedEntry = {
        uri: 'https://www.webtoons.com/en/drama/example-series/rss?title_no=1049',
        hint: { key: 'webtoons:series' },
      }

      expect(webtoons.feeds.getFeedEntry('series', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the feed of a series on every host that serves it', () => {
      const value = {
        language: 'en',
        genre: 'challenge',
        name: 'example-series',
        titleNo: '97265',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://www.webtoons.com/en/challenge/example-series/rss?title_no=97265',
          'https://sg.webtoons.com/en/challenge/example-series/rss?title_no=97265',
          'https://us.webtoons.com/en/challenge/example-series/rss?title_no=97265',
        ],
        hint: { key: 'webtoons:series' },
      }

      expect(webtoons.feeds.getFeedSpellings('series', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should return the main URL of %s', (value, expected) => {
      const exactRead = webtoons.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [webtoons])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep the main feed of a series', () => {
      const value = 'https://www.webtoons.com/en/challenge/example-series/rss?title_no=97265'

      expect(getMainFeedUrl(value, [webtoons])).toBe(value)
    })

    it('should return undefined for a feed under a segment that is no language', () => {
      const value = 'https://sg.webtoons.com/xx/challenge/example-series/rss?title_no=97265'

      expect(getMainFeedUrl(value, [webtoons])).toBeUndefined()
    })

    it('should return undefined for a title number that is not digits', () => {
      const value = 'https://sg.webtoons.com/en/challenge/example-series/rss?title_no=latest'

      expect(getMainFeedUrl(value, [webtoons])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should return the main URL of %s', (value, expected) => {
        expect(getMainFeedUrl(value, [webtoons])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = webtoons.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(webtoons.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.webtoons.com/en/fantasy/example-series/List?title_no=95'
      const page = webtoons.pages.readUrl(value)

      expect(page?.key).toBe('series')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = webtoons.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
