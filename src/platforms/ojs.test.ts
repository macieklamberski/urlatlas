import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { ojs } from './ojs.js'

const feedValues: Array<string> = [
  'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/atom',
  'https://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/rss',
  'https://example.com/gateway/plugin/WebFeedGatewayPlugin/rss2',
  'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/atom',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/index.php/journal/$$$call$$$/page/page/css?name=stylesheet',
    'component',
    { scheme: 'https', host: 'example.com', base: ['index.php', 'journal'] },
  ],
  [
    'https://example.com/$$$call$$$/page/page/css?name=stylesheet',
    'component',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/index/$$$call$$$/page/page/css?name=stylesheet',
    'component',
    { scheme: 'https', host: 'example.com', base: ['index.php', 'index'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'http://example.com/journal/$$$CALL$$$/page/page/css?name=bootstrapTheme-stylesheet',
    'component',
    { scheme: 'http', host: 'example.com', base: ['journal'] },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/index.php/journal/styles/main.css',
  'not-a-url',
]

describe('ojs', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(ojs.feeds.getFeedHint(value)).toBeUndefined()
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

      expect(ojs.feeds.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RDF articles feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['index.php', 'journal'],
      }
      const expected =
        'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/rss'

      expect(ojs.feeds.getFeedUrl('articles', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS articles feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['index.php', 'journal'],
      }
      const expected =
        'https://example.com/index.php/journal/gateway/plugin/WebFeedGatewayPlugin/rss2'

      expect(ojs.feeds.getFeedUrl('articles', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom announcements feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('announcements', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RDF announcements feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/rss'

      expect(ojs.feeds.getFeedUrl('announcements', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS announcements feed of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected =
        'https://example.com/journal/gateway/plugin/AnnouncementFeedGatewayPlugin/rss2'

      expect(ojs.feeds.getFeedUrl('announcements', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom articles feed without a format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected = 'https://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the articles feed of a journal on its own domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['journal'],
      }
      const expected = 'https://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['journal'],
      }
      const expected = 'http://example.org/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(ojs.feeds.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the articles feed without a host', () => {
      const value = {}

      expect(ojs.feeds.getFeedUrl('articles', { values: value, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for the announcements feed without a host', () => {
      const value = {}
      const feedUrl = ojs.feeds.getFeedUrl('announcements', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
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

      expect(ojs.feeds.getFeedEntry('announcements', { values: value, format: 'rdf' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the articles feed at the origin of a journal on its own domain', () => {
      const value = 'https://example.com/issue/current'
      const expected = 'https://example.com/gateway/plugin/WebFeedGatewayPlugin/atom'
      const feedUrl = ojs.feeds.forSite(value)?.getFeedUrl('articles', { format: 'atom' })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an articles feed over http', () => {
      const value = 'http://example.com/journal/gateway/plugin/WebFeedGatewayPlugin/atom'

      expect(getMainFeedUrl(value, [ojs])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = ojs.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(ojs.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word', () => {
      const value = 'https://example.com/index.php/journal/$$$Call$$$/page/page/css?name=stylesheet'
      const options = { isAnyHost: true }
      const page = ojs.pages.readUrl(value, options)

      expect(page?.key).toBe('component')
      expect(page?.isLenientMatch).toBe(true)
      expect(page?.values).toEqual({
        scheme: 'https',
        host: 'example.com',
        base: ['index.php', 'journal'],
      })
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const options = { isAnyHost: true }
        const page: UrlMatch<string, UrlRow> | undefined = ojs.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
