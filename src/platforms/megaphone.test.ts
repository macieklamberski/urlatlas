import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { megaphone } from './megaphone.js'

const feedClaimValues: Array<string> = [
  'https://feeds.megaphone.fm/ABC1234567890',
  'http://feeds.megaphone.fm/ABC1234567890',
  'https://feeds.megaphone.fm/ABC1234567890?limit=300',
  'https://feeds.megaphone.fm/example-show',
]

const edgeFeedClaimValues: Array<string> = ['https://feeds.megaphone.fm/ABC1234567890/']

const pageCases: Array<PageCase> = [
  ['https://playlist.megaphone.fm/?p=ADL1234567890', 'playlist', { showId: 'ADL1234567890' }],
  ['https://player.megaphone.fm/ADL1234567890', 'episode', { episodeId: 'ADL1234567890' }],
  ['https://playlist.megaphone.fm/?p=ABC1234567890', 'playlist', { showId: 'ABC1234567890' }],
  ['https://playlist.megaphone.fm/?p=my-show', 'playlist', { showId: 'my-show' }],
  ['https://player.megaphone.fm/ABC9876543210', 'episode', { episodeId: 'ABC9876543210' }],
  ['https://player.megaphone.fm/?e=ABC9876543210', 'episode', { episodeId: 'ABC9876543210' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://player.megaphone.fm/ABC9876543210/', 'episode', { episodeId: 'ABC9876543210' }],
]

const refusedPageValues: Array<string> = [
  'https://playlist.megaphone.fm/',
  'https://player.megaphone.fm/about',
  'https://example.com/?p=ADL1234567890',
  'https://playlist.megaphone.fm/?p=bad%20id',
  'https://player.megaphone.fm/',
  'https://player.megaphone.fm/services',
  'https://player.megaphone.fm/services/oembed',
  'https://feeds.megaphone.fm/ABC1234567890',
  'https://example.com/?p=ABC1234567890',
  'https://example.com/',
  'not-a-url',
]

describe('megaphone', () => {
  describe('hosts', () => {
    it('should list the feed host and the two player hosts', () => {
      const expected = {
        exact: ['feeds.megaphone.fm', 'playlist.megaphone.fm', 'player.megaphone.fm'],
      }

      expect(megaphone.hosts).toEqual(expected)
    })
  })

  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the podcast hint of %s', (value) => {
      const exactRead = megaphone.feeds.readUrl(value)

      const expected: FeedHint = { key: 'megaphone:podcast' }

      expect(megaphone.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the feeds host root', () => {
      const value = 'https://feeds.megaphone.fm/'

      expect(megaphone.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://feeds.megaphone.fm/ABC1234567890/episodes'

      expect(megaphone.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist embed', () => {
      const value = 'https://playlist.megaphone.fm/?p=ABC1234567890'

      expect(megaphone.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on the apex host', () => {
      const value = 'https://megaphone.fm/ABC1234567890'

      expect(megaphone.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on another host', () => {
      const value = 'https://example.com/ABC1234567890'

      expect(megaphone.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file on the feeds host', () => {
      const value = 'https://feeds.megaphone.fm/robots.txt'

      expect(megaphone.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimValues)('should return the podcast hint of %s', (value) => {
        const expected: FeedHint = { key: 'megaphone:podcast' }

        expect(megaphone.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { showId: 'ABC1234567890' }
      const expected = 'https://feeds.megaphone.fm/ABC1234567890'

      expect(megaphone.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a show id', () => {
      const value = {}

      expect(megaphone.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the podcast feed of a show id with a dot', () => {
      const value = { showId: 'robots.txt' }

      expect(megaphone.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { showId: 'ABC1234567890' }
      const expected: FeedEntry = {
        uri: 'https://feeds.megaphone.fm/ABC1234567890',
        hint: { key: 'megaphone:podcast' },
      }

      expect(megaphone.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://feeds.megaphone.fm/ABC1234567890'
      const expected = 'https://feeds.megaphone.fm/ABC1234567890'

      expect(getMainFeedUrl(value, [megaphone])).toBe(expected)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://feeds.megaphone.fm/ABC1234567890'

      expect(getMainFeedUrl(value, [megaphone])).toBe(value)
    })

    it('should keep a show feed with a limit parameter', () => {
      const value = 'https://feeds.megaphone.fm/ABC1234567890?limit=300'

      expect(getMainFeedUrl(value, [megaphone])).toBe(value)
    })

    it('should return undefined for a show path on another host', () => {
      const value = 'http://example.com/ABC1234567890'

      expect(getMainFeedUrl(value, [megaphone])).toBeUndefined()
    })

    it('should return undefined for a file on the feeds host over http', () => {
      const value = 'http://feeds.megaphone.fm/robots.txt'

      expect(getMainFeedUrl(value, [megaphone])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://playlist.megaphone.fm/?P=ABC1234567890'
      const page = megaphone.pages.readUrl(value)

      expect(page?.key).toBe('playlist')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = megaphone.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(megaphone.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = megaphone.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
