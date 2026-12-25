import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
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
      expect(ojs.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom articles feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['index.php', 'journal'],
      }
      const expected =
        'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RDF articles feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['index.php', 'journal'],
      }
      const expected =
        'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/rss'

      expect(ojs.getFeedUrl('articles', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS articles feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['index.php', 'journal'],
      }
      const expected =
        'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/rss2'

      expect(ojs.getFeedUrl('articles', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom announcements feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/atom'

      expect(ojs.getFeedUrl('announcements', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RDF announcements feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/rss'

      expect(ojs.getFeedUrl('announcements', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS announcements feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/rss2'

      expect(ojs.getFeedUrl('announcements', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom articles feed without a format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected = 'https://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the articles feed of a journal on its own domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected = 'https://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['journal'],
      }
      const expected = 'http://example.org/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RDF announcements feed of a journal with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/rss',
        hint: { key: 'ojs:announcements', format: 'rdf' },
      }

      expect(ojs.getFeedEntry('announcements', { values: value, format: 'rdf' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the articles feed at the origin of a journal on its own domain', () => {
      const value = 'https://example.com/issue/current'
      const expected = 'https://example.com/gateway/plugin/WebFeedGatewayPlugin/atom'
      const feedUrl = ojs.forSite(value)?.getFeedUrl('articles', { format: 'atom' })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an articles feed over http', () => {
      const value = 'http://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
