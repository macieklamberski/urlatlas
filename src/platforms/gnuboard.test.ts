import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { gnuboard } from './gnuboard.js'

const feedValues: Array<string> = [
  'https://example.com/bbs/rss.php?bo_table=notice',
  'https://example.com/g4/bbs/rss.php?bo_table=notice',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/bbs/board.php?bo_table=notice',
    'board',
    { board: 'notice', scheme: 'https', host: 'example.com' },
  ],
  [
    'http://example.org/g4/bbs/board.php?bo_table=column&wr_id=465',
    'board',
    { board: 'column', scheme: 'http', host: 'example.org', base: ['g4'] },
  ],
  ['https://example.com/bbs/board.php', 'boardScript', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog/535', 'page', { scheme: 'https', host: 'example.com' }],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'http://example.org/G4/BBS/Board.php?bo_table=column',
    'board',
    { board: 'column', scheme: 'http', host: 'example.org', base: ['G4'] },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('gnuboard', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(gnuboard.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a board under a root', () => {
      const value = {
        scheme: 'https',
        host: 'www.example.com',
        board: 'notice',
      }
      const expected = 'https://www.example.com/bbs/rss.php?bo_table=notice'

      expect(gnuboard.feeds.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should build the feed of a board under a base', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['g4'],
        board: 'column_man',
      }
      const expected = 'http://example.org/g4/bbs/rss.php?bo_table=column_man'

      expect(gnuboard.feeds.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should encode an ampersand in a board name', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        board: 'free&notice',
      }
      const expected = 'https://example.com/bbs/rss.php?bo_table=free%26notice'

      expect(gnuboard.feeds.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should return undefined for the board feed without a host', () => {
      const value = { board: 'notice' }

      expect(gnuboard.feeds.getFeedUrl('board', { values: value })).toBeUndefined()
    })

    it('should return undefined for the board feed without a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(gnuboard.feeds.getFeedUrl('board', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a board with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        board: 'notice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/bbs/rss.php?bo_table=notice',
        hint: { key: 'gnuboard:board' },
      }

      expect(gnuboard.feeds.getFeedEntry('board', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the feed at the origin of a board page', () => {
      const value = 'https://example.com/bbs/board.php?bo_table=notice'
      const expected = 'https://example.com/bbs/rss.php?bo_table=notice'
      const feedUrl = gnuboard.feeds
        .forSite(value)
        ?.getFeedUrl('board', { values: { board: 'notice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/bbs/board.php?bo_table=notice'
      const expected = 'http://example.org/bbs/rss.php?bo_table=notice'
      const feedUrl = gnuboard.feeds
        .forSite(value)
        ?.getFeedUrl('board', { values: { board: 'notice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the board feed without a board', () => {
      const value = 'https://example.com/'
      const feedUrl = gnuboard.feeds.forSite(value)?.getFeedUrl('board')

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a board feed over http', () => {
      const value = 'http://example.com/bbs/rss.php?bo_table=notice'

      expect(getMainFeedUrl(value, [gnuboard])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = gnuboard.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it('should read a short URL under the install root given', () => {
      const value = 'https://example.com/g5/reviews/111'
      const options = { base: ['g5'] }
      const expected = {
        scheme: 'https',
        host: 'example.com',
        base: ['g5'],
      }

      const page = gnuboard.pages.readUrl(value, options)

      expect(page?.values).toEqual(expected)
    })

    it('should return undefined for a page outside the install root given', () => {
      const value = 'https://example.com/g6/reviews/111'
      const options = { base: ['g5'] }

      expect(gnuboard.pages.readUrl(value, options)).toBeUndefined()
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(gnuboard.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Bbs/board.php?bo_table=notice'
      const options = { isAnyHost: true }
      const page = gnuboard.pages.readUrl(value, options)

      expect(page?.key).toBe('board')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          const options = { isAnyHost: true }
          const page: UrlMatch<string, UrlRow> | undefined = gnuboard.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
