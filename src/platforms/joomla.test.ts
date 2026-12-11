import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { joomla } from './joomla.js'

const feedValues: Array<string> = [
  'https://example.com/?format=feed&type=rss',
  'https://example.com/news?format=feed&type=atom',
  'https://example.com/index.php?option=com_content&view=category&id=8&format=feed&type=rss',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/index.php?option=com_content&view=category&id=8&Itemid=3',
    'view',
    {
      scheme: 'https',
      host: 'example.com',
      page: 'index.php',
      option: 'com_content',
      view: 'category',
      id: '8',
      Itemid: '3',
    },
  ],
  [
    'https://example.com/index.php?option=com_content&view=category&limitstart=10',
    'view',
    {
      scheme: 'https',
      host: 'example.com',
      page: 'index.php',
      option: 'com_content',
      view: 'category',
    },
  ],
  [
    'https://example.com/site/?option=com_content&view=article&id=8',
    'view',
    {
      scheme: 'https',
      host: 'example.com',
      base: ['site'],
      option: 'com_content',
      view: 'article',
      id: '8',
    },
  ],
  [
    'https://example.com/index.php?view=category&id=8',
    'view',
    { scheme: 'https', host: 'example.com', page: 'index.php' },
  ],
  [
    'http://example.org/blog/announcements.html',
    'view',
    { scheme: 'http', host: 'example.org', base: ['blog'], page: 'announcements.html' },
  ],
  ['https://example.com/news/', 'view', { scheme: 'https', host: 'example.com', base: ['news'] }],
  ['https://example.com/', 'view', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/index.php?option=com_content&view=category&id=8%3Anews',
    'view',
    {
      scheme: 'https',
      host: 'example.com',
      page: 'index.php',
      option: 'com_content',
      view: 'category',
      id: '8:news',
    },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/news', 'not-a-url']

describe('joomla', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(joomla.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a view', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'news',
      }
      const expected = 'https://example.com/news?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a view', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'news',
      }
      const expected = 'https://example.com/news?format=feed&type=atom'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should write a colon in a routing value as is', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        option: 'com_content',
        view: 'category',
        id: '8:news',
      }
      const expected =
        'https://example.com/index.php?format=feed&type=rss&option=com_content&view=category&id=8:news'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a view in a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        page: 'announcements.html',
      }
      const expected = 'https://example.com/blog/announcements.html?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should keep the trailing slash of a view path that ends in one', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['news'],
      }
      const expected = 'https://example.com/news/?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of the home page', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/?format=feed&type=atom'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        page: 'blog',
      }
      const expected = 'http://example.org/blog?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should pass the routing query of a view without friendly URLs', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        option: 'com_content',
        view: 'category',
        id: '8',
      }
      const expected =
        'https://example.com/index.php?format=feed&type=rss&option=com_content&view=category&id=8'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should pass the routing query into the Atom feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        option: 'com_content',
        view: 'category',
        id: '8',
      }
      const expected =
        'https://example.com/index.php?format=feed&type=atom&option=com_content&view=category&id=8'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should leave out a value that is no routing pair', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        option: 'com_content',
        limitstart: '10',
      }
      const expected = 'https://example.com/index.php?format=feed&type=rss&option=com_content'

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the view feed without a host', () => {
      const value = { option: 'com_content' }

      expect(joomla.feeds.getFeedUrl('view', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of a view with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/news?format=feed&type=rss',
        hint: {
          key: 'joomla:view',
          format: 'rss',
        },
      }

      expect(joomla.feeds.getFeedEntry('view', { values: value, format: 'rss' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the feed under a page passed for a page', () => {
      const value = 'https://example.com/news'
      const params = { page: 'news' }
      const expected = 'https://example.com/news?format=feed&type=atom'
      const pageFeeds = joomla.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('view', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a view feed over http', () => {
      const value = 'http://example.com/news?format=feed&type=rss'

      expect(getMainFeedUrl(value, [joomla])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      expectRead(joomla.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedPageValues)(
      'should return undefined for %s, which names no platform',
      (value) => {
        expect(joomla.pages.readUrl(value)).toBeUndefined()
      },
    )

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/index.php?Option=com_content&view=category&id=8&Itemid=3'
      const options = { isAnyHost: true }
      const page = joomla.pages.readUrl(value, options)

      expect(page?.key).toBe('view')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
