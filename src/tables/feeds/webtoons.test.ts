import { describe, expect, it } from 'bun:test'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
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
    'http://www.webtoons.com/en/challenge/example-series/rss?title_no=741756',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://webtoons.com/en/challenge/example-series/rss?title_no=741756',
    'https://www.webtoons.com/en/challenge/example-series/rss?title_no=741756',
  ],
]

describe('webtoons', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the series hint of %s', (value) => {
      expectFeedHint(webtoons, [value, { key: 'webtoons:series' }], false)
    })

    it('should return undefined for a feed under a segment that is no language', () => {
      const value = 'https://www.webtoons.com/xx/challenge/example-series/rss?title_no=97265'

      expect(webtoons.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a series page', () => {
      const value = 'https://www.webtoons.com/en/challenge/example-series/list?title_no=97265'

      expect(webtoons.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a title number', () => {
      const value = 'https://www.webtoons.com/en/challenge/example-series/rss'

      expect(webtoons.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/en/challenge/example-series/rss?title_no=97265'

      expect(webtoons.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a title number that is not digits', () => {
      const value = 'https://www.webtoons.com/en/challenge/example-series/rss?title_no=latest'

      expect(webtoons.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimValues)('should return the series hint of %s', (value) => {
        expectFeedHint(webtoons, [value, { key: 'webtoons:series' }], true)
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

      expect(webtoons.getFeedUrl('series', { values: value })).toBe(expected)
    })

    it('should build the challenge feed of a Canvas series', () => {
      const value = {
        language: 'en',
        genre: 'canvas',
        name: 'example-series',
        titleNo: '803012',
      }
      const expected = 'https://www.webtoons.com/en/challenge/example-series/rss?title_no=803012'

      expect(webtoons.getFeedUrl('series', { values: value, variant: 'canvas' })).toBe(expected)
    })

    it('should return undefined for a segment that is no language', () => {
      const value = {
        language: 'xx',
        genre: 'challenge',
        name: 'example-series',
        titleNo: '97265',
      }

      expect(webtoons.getFeedUrl('series', { values: value })).toBeUndefined()
    })

    it('should return undefined for a title number that is not digits', () => {
      const value = {
        language: 'en',
        genre: 'challenge',
        name: 'example-series',
        titleNo: 'latest',
      }

      expect(webtoons.getFeedUrl('series', { values: value })).toBeUndefined()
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

      expect(webtoons.getFeedEntry('series', { values: value })).toEqual(expected)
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

      expect(webtoons.getFeedSpellings('series', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should return the main URL of %s', (value, expected) => {
      expectMainFeedUrl(webtoons, [value, expected], false)
    })

    it('should keep the main feed of a series', () => {
      const value = 'https://www.webtoons.com/en/challenge/example-series/rss?title_no=97265'

      expect(webtoons.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed under a segment that is no language', () => {
      const value = 'https://sg.webtoons.com/xx/challenge/example-series/rss?title_no=97265'

      expect(webtoons.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a title number that is not digits', () => {
      const value = 'https://sg.webtoons.com/en/challenge/example-series/rss?title_no=latest'

      expect(webtoons.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should return the main URL of %s', (value, expected) => {
        expectMainFeedUrl(webtoons, [value, expected], true)
      })
    })
  })
})
