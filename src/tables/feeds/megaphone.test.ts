import { describe, expect, it } from 'bun:test'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { megaphone } from './megaphone.js'

const feedClaimValues: Array<string> = [
  'https://feeds.megaphone.fm/ABC1234567890',
  'http://feeds.megaphone.fm/ABC1234567890',
  'https://feeds.megaphone.fm/ABC1234567890?limit=300',
  'https://feeds.megaphone.fm/example-show',
]

const edgeFeedClaimValues: Array<string> = ['https://feeds.megaphone.fm/ABC1234567890/']

describe('megaphone', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the podcast hint of %s', (value) => {
      expectFeedHint(megaphone, [value, { key: 'megaphone:podcast' }], false)
    })

    it('should return undefined for the feeds host root', () => {
      const value = 'https://feeds.megaphone.fm/'

      expect(megaphone.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://feeds.megaphone.fm/ABC1234567890/episodes'

      expect(megaphone.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist embed', () => {
      const value = 'https://playlist.megaphone.fm/?p=ABC1234567890'

      expect(megaphone.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on the apex host', () => {
      const value = 'https://megaphone.fm/ABC1234567890'

      expect(megaphone.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on another host', () => {
      const value = 'https://example.com/ABC1234567890'

      expect(megaphone.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file on the feeds host', () => {
      const value = 'https://feeds.megaphone.fm/robots.txt'

      expect(megaphone.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimValues)('should return the podcast hint of %s', (value) => {
        expectFeedHint(megaphone, [value, { key: 'megaphone:podcast' }], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { showId: 'ABC1234567890' }
      const expected = 'https://feeds.megaphone.fm/ABC1234567890'

      expect(megaphone.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a show id with a dot', () => {
      const value = { showId: 'robots.txt' }

      expect(megaphone.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { showId: 'ABC1234567890' }
      const expected: FeedEntry = {
        uri: 'https://feeds.megaphone.fm/ABC1234567890',
        hint: { key: 'megaphone:podcast' },
      }

      expect(megaphone.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://feeds.megaphone.fm/ABC1234567890'
      const expected = 'http://feeds.megaphone.fm/ABC1234567890'

      expect(megaphone.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a show feed with a limit parameter', () => {
      const value = 'https://feeds.megaphone.fm/ABC1234567890?limit=300'

      expect(megaphone.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a show path on another host', () => {
      const value = 'http://example.com/ABC1234567890'

      expect(megaphone.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a file on the feeds host over http', () => {
      const value = 'http://feeds.megaphone.fm/robots.txt'

      expect(megaphone.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
