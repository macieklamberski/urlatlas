import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { megaphone } from './megaphone.js'

const claimedValues: Array<string> = [
  'https://feeds.megaphone.fm/ABC1234567890',
  'https://feeds.megaphone.fm/ABC1234567890/',
  'http://feeds.megaphone.fm/ABC1234567890',
  'https://feeds.megaphone.fm/ABC1234567890?limit=300',
  'https://feeds.megaphone.fm/example-show',
]

describe('megaphone', () => {
  describe('getFeedHint', () => {
    it.each(claimedValues)('should return the podcast hint of %s', (value) => {
      const expected: FeedHint = { key: 'megaphone:podcast' }

      expect(megaphone.feeds.getFeedHint(value)).toEqual(expected)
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
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { showId: 'ABC1234567890' }
      const expected = 'https://feeds.megaphone.fm/ABC1234567890'

      expect(megaphone.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should return undefined for the podcast feed without a show id', () => {
      const value = {}

      expect(megaphone.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })

    it('should return undefined for the podcast feed of a show id with a dot', () => {
      const value = { showId: 'robots.txt' }

      expect(megaphone.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { showId: 'ABC1234567890' }
      const expected: FeedEntry = {
        uri: 'https://feeds.megaphone.fm/ABC1234567890',
        hint: { key: 'megaphone:podcast' },
      }

      expect(megaphone.feeds.getFeedEntry('podcast', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://feeds.megaphone.fm/ABC1234567890'
      const expected = 'https://feeds.megaphone.fm/ABC1234567890'

      expect(getMainFeedUrl(value, [megaphone])).toBe(expected)
    })

    it('should return undefined for a show feed already on its main URL', () => {
      const value = 'https://feeds.megaphone.fm/ABC1234567890'

      expect(getMainFeedUrl(value, [megaphone])).toBeUndefined()
    })

    it('should return undefined for a show feed with a limit parameter', () => {
      const value = 'https://feeds.megaphone.fm/ABC1234567890?limit=300'

      expect(getMainFeedUrl(value, [megaphone])).toBeUndefined()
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
})
