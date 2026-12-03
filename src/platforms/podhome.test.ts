import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { podhome } from './podhome.js'

const feedClaimValues: Array<string> = [
  'https://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000',
  'http://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000',
  'https://serve.podhome.fm/rss/ABCDEF00-0000-4000-8000-000000000000',
  'https://serve.podhome.fm/rss/00000000000040008000000000000000',
]

describe('podhome', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the podcast hint of %s', (value) => {
      const exactRead = podhome.feeds.readUrl(value)

      const expected: FeedHint = { key: 'podhome:podcast' }

      expect(podhome.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the feed path without an id', () => {
      const value = 'https://serve.podhome.fm/rss/'

      expect(podhome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000/extra'

      expect(podhome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://serve.podhome.fm/example-show'

      expect(podhome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an episode page', () => {
      const value = 'https://serve.podhome.fm/episodepage/example-show/1'

      expect(podhome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex host', () => {
      const value = 'https://podhome.fm/rss/00000000-0000-4000-8000-000000000000'

      expect(podhome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss/00000000-0000-4000-8000-000000000000'

      expect(podhome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the stylesheet every feed links', () => {
      const value = 'https://serve.podhome.fm/rss/xslsheet'

      expect(podhome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast feed with its route in another letter case', () => {
      const value = 'https://serve.podhome.fm/RSS/ABCDEF00-0000-4000-8000-000000000000'

      expect(podhome.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { feedId: '00000000-0000-4000-8000-000000000000' }
      const expected = 'https://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000'

      expect(podhome.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a word in place of the feed id', () => {
      const value = { feedId: 'xslsheet' }

      expect(podhome.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the podcast feed without a feed id', () => {
      const value = {}

      expect(podhome.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { feedId: '00000000-0000-4000-8000-000000000000' }
      const expected: FeedEntry = {
        uri: 'https://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000',
        hint: { key: 'podhome:podcast' },
      }

      expect(podhome.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000'
      const expected = 'https://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [podhome])).toBe(expected)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [podhome])).toBe(value)
    })

    it('should return undefined for a show feed with a trailing slash', () => {
      const value = 'https://serve.podhome.fm/rss/00000000-0000-4000-8000-000000000000/'

      expect(getMainFeedUrl(value, [podhome])).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/rss/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [podhome])).toBeUndefined()
    })

    it('should return undefined for the stylesheet every feed links over http', () => {
      const value = 'http://serve.podhome.fm/rss/xslsheet'

      expect(getMainFeedUrl(value, [podhome])).toBeUndefined()
    })
  })
})
