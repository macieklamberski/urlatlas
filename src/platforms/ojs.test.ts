import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ojs } from './ojs.js'

const feedValues: Array<string> = [
  'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/atom',
  'https://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/rss',
  'https://example.com/gateway/plugin/WebFeedGatewayPlugin/rss2',
  'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/atom',
]

describe('ojs', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(ojs.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom articles feed of a journal', () => {
      const value = { root: 'https://example.com/index.php/journal' }
      const expected =
        'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', value, 'atom')).toBe(expected)
    })

    it('should build the RDF articles feed of a journal', () => {
      const value = { root: 'https://example.com/index.php/journal' }
      const expected =
        'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/rss'

      expect(ojs.feeds.getFeedUrl('articles', value, 'rdf')).toBe(expected)
    })

    it('should build the RSS articles feed of a journal', () => {
      const value = { root: 'https://example.com/index.php/journal' }
      const expected =
        'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/rss2'

      expect(ojs.feeds.getFeedUrl('articles', value, 'rss')).toBe(expected)
    })

    it('should build the Atom announcements feed of a journal', () => {
      const value = { root: 'https://example.com/journal' }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('announcements', value, 'atom')).toBe(expected)
    })

    it('should build the RDF announcements feed of a journal', () => {
      const value = { root: 'https://example.com/journal' }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/rss'

      expect(ojs.feeds.getFeedUrl('announcements', value, 'rdf')).toBe(expected)
    })

    it('should build the RSS announcements feed of a journal', () => {
      const value = { root: 'https://example.com/journal' }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/rss2'

      expect(ojs.feeds.getFeedUrl('announcements', value, 'rss')).toBe(expected)
    })

    it('should build the Atom articles feed without a format', () => {
      const value = { root: 'https://example.com/journal' }
      const expected = 'https://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', value)).toBe(expected)
    })

    it('should build the articles feed of a journal on its own domain', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', value, 'atom')).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = { root: 'https://example.com/journal/' }
      const expected = 'https://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', value, 'atom')).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org/journal' }
      const expected = 'http://example.org/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the articles feed without a root', () => {
      const value = {}

      expect(ojs.feeds.getFeedUrl('articles', value, 'atom')).toBeUndefined()
    })

    it('should return undefined for the announcements feed without a root', () => {
      const value = {}

      expect(ojs.feeds.getFeedUrl('announcements', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RDF announcements feed of a journal with its hint', () => {
      const value = { root: 'https://example.com/journal' }
      const expected: FeedEntry = {
        uri: 'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/rss',
        hint: { key: 'ojs:announcements', format: 'rdf' },
      }

      expect(ojs.feeds.getFeedEntry('announcements', value, 'rdf')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the articles feed at the origin of a journal on its own domain', () => {
      const value = 'https://example.com/issue/current'
      const expected = 'https://example.com/gateway/plugin/WebFeedGatewayPlugin/atom'
      const feedUrl = ojs.feeds.forUrl(value)?.getFeedUrl('articles', {}, 'atom')

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an articles feed over http', () => {
      const value = 'http://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(getMainFeedUrl(value, [ojs])).toBeUndefined()
    })
  })
})
