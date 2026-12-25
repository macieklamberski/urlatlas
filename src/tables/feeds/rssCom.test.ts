import { describe, expect, it } from 'bun:test'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { rssCom } from './rssCom.js'

const feedClaimValues: Array<string> = [
  'https://media.rss.com/alice-show/feed.xml',
  'http://media.rss.com/alice-show/feed.xml',
]

describe('rssCom', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the podcast hint of %s', (value) => {
      expectFeedHint(rssCom, [value, { key: 'rss-com:podcast' }], false)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://rss.com/podcasts/alice-show'

      expect(rssCom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on the feed host without the feed file', () => {
      const value = 'https://media.rss.com/alice-show/'

      expect(rssCom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed file without a show', () => {
      const value = 'https://media.rss.com/feed.xml'

      expect(rssCom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a folder of a show', () => {
      const value = 'https://media.rss.com/alice-show/episodes/feed.xml'

      expect(rssCom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://rss.com/alice-show/feed.xml'

      expect(rssCom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice-show/feed.xml'

      expect(rssCom.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { show: 'alice-show' }
      const expected = 'https://media.rss.com/alice-show/feed.xml'

      expect(rssCom.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { show: 'alice-show' }
      const expected: FeedEntry = {
        uri: 'https://media.rss.com/alice-show/feed.xml',
        hint: { key: 'rss-com:podcast' },
      }

      expect(rssCom.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://media.rss.com/alice-show/feed.xml'
      const expected = 'http://media.rss.com/alice-show/feed.xml'

      expect(rssCom.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/alice-show/feed.xml'

      expect(rssCom.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
