import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { smf } from './smf.js'

const feedValues: Array<string> = [
  'https://example.com/forum/index.php?action=.xml;type=rss2',
  'https://example.com/forum/index.php?action=.xml;type=atom',
  'https://example.com/forum/index.php?action=.xml;type=rss2;board=11',
  'https://example.com/forum/index.php?action=.xml;type=atom;board=11',
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/index.php?board=11.0',
    'board',
    { board: '11', start: '0', scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?PHPSESSID=abc123&board=11.0',
    'board',
    { board: '11', start: '0', scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?action=forum;board=11.0',
    'board',
    { board: '11', start: '0', scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?PHPSESSID=abc123;board=11.20',
    'board',
    {
      board: '11',
      start: '20',
      scheme: 'https',
      host: 'example.com',
      base: ['forum', 'index.php'],
    },
  ],
  [
    'https://example.com/forum/index.php?board=11',
    'board',
    { board: '11', scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?board=11.new',
    'board',
    {
      board: '11',
      start: 'new',
      scheme: 'https',
      host: 'example.com',
      base: ['forum', 'index.php'],
    },
  ],
  [
    'https://example.com/forum/index.php?topic=5.0',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?board=general.0',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
]

const refusedRootPageValues: Array<string> = ['https://example.com/board/index.php?board=11.0']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/index.php',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?PHPSESSID=abc123',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
]

describe('smf', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(smf.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a board page', () => {
      const value = 'https://example.com/forum/index.php?board=11.0'

      expect(smf.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed under a forum URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2'

      expect(smf.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed under a forum URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=atom'

      expect(smf.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2;board=11'

      expect(smf.feeds.getFeedUrl('board', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=atom;board=11'

      expect(smf.feeds.getFeedUrl('board', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed under a forum URL without a script name', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum?action=.xml;type=rss2'

      expect(smf.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should drop the trailing slash of a forum URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum?action=.xml;type=rss2'

      expect(smf.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should encode an ampersand in a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '1&x=2',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2;board=1%26x=2'

      expect(smf.feeds.getFeedUrl('board', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the board feed without a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
      }

      expect(smf.feeds.getFeedUrl('board', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the board feed without a forum URL', () => {
      const value = { board: '11' }

      expect(smf.feeds.getFeedUrl('board', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a forum URL', () => {
      const value = {}

      expect(smf.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a board with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '11',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/forum/index.php?action=.xml;type=atom;board=11',
        hint: { key: 'smf:board', format: 'atom' },
      }

      expect(smf.feeds.getFeedEntry('board', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build under the forum URL given over the origin of the page', () => {
      const value = 'https://example.com/forum/index.php?board=11.0'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2;board=11'
      const pageFeeds = smf.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('board', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(smf.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a board feed over http', () => {
      const value = 'http://example.com/forum/index.php?action=.xml;type=rss2;board=11'

      expect(getMainFeedUrl(value, [smf])).toBeUndefined()
    })
  })

  describe('pages', () => {
    const options = { base: '/forum/index.php' }

    it.each(rootPageCases)(
      'should read %s as the %s page under its script',
      (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = smf.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      },
    )

    it.each(refusedRootPageValues)('should return undefined for %s', (value) => {
      expect(smf.pages.readUrl(value, options)).toBeUndefined()
    })

    it.each(anyHostPageCases)(
      'should read the script url %s as the %s page',
      (value, key, params) => {
        expectRead(smf.pages, [value, key, params], false, { isAnyHost: true })
      },
    )

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/forum/index.php?Board=11.0'
      const options = { isAnyHost: true }
      const page = smf.pages.readUrl(value, options)

      expect(page?.key).toBe('board')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
