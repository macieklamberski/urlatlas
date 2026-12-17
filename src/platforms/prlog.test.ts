import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectFeedHint, expectSchemeRead } from './cases.js'
import { prlog } from './prlog.js'

const feedClaimValues: Array<string> = []

const edgeFeedClaimValues: Array<string> = [
  'https://pressroom.prlog.org/Example_Co/latest.xml',
  'http://pressroom.prlog.org/Example_Co/latest.xml',
  'https://pressroom.prlog.org/Example_Co/latest.xml?utm_source=example',
]

const pageCases: Array<PageCase> = [
  ['https://pressroom.prlog.org/Example_Co/', 'pressroom', { pressroomId: 'Example_Co' }],
  ['https://pressroom.prlog.org/Example_Co/latest.xml', 'pressroom', { pressroomId: 'Example_Co' }],
  ['https://pressroom.prlog.org/example_co/', 'pressroom', { pressroomId: 'example_co' }],
  ['http://pressroom.prlog.org/Example_Co/', 'pressroom', { pressroomId: 'Example_Co' }],
]

const refusedPageValues: Array<string> = [
  'https://pressroom.prlog.org/',
  'https://www.prlog.org/news/tag/equity/',
  'https://example.com/Example_Co/',
  'not-a-url',
]

describe('prlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the press releases hint of %s', (value) => {
      expectFeedHint(prlog, [value, { key: 'prlog:press-releases' }], false)
    })

    it('should return undefined for a pressroom page', () => {
      const value = 'https://pressroom.prlog.org/Example_Co/'

      expect(prlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the pressroom directory', () => {
      const value = 'https://pressroom.prlog.org/latest.xml'

      expect(prlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file of a pressroom', () => {
      const value = 'https://pressroom.prlog.org/Example_Co/rss.xml'

      expect(prlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the main site', () => {
      const value = 'https://www.prlog.org/news/rss.xml'

      expect(prlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a pressroom feed path on the apex host', () => {
      const value = 'https://prlog.org/Example_Co/latest.xml'

      expect(prlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/Example_Co/latest.xml'

      expect(prlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimValues)('should return the press releases hint of %s', (value) => {
        expectFeedHint(prlog, [value, { key: 'prlog:press-releases' }], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a pressroom with the id in lowercase', () => {
      const value = { pressroomId: 'Example_Co' }
      const expected = 'https://pressroom.prlog.org/example_co/latest.xml'

      expect(prlog.feeds.getFeedUrl('press-releases', { values: value })).toBe(expected)
    })

    it('should keep a raw + in a pressroom id read from its page', () => {
      const page = prlog.pages.readUrl('https://pressroom.prlog.org/C+Plus/')
      const feedUrl = prlog.feeds.getFeedUrl('press-releases', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://pressroom.prlog.org/c+plus/latest.xml'

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the press releases feed without a pressroom id', () => {
      const value = {}

      expect(prlog.feeds.getFeedUrl('press-releases', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a pressroom with its hint', () => {
      const value = { pressroomId: 'Example_Co' }
      const expected: FeedEntry = {
        uri: 'https://pressroom.prlog.org/example_co/latest.xml',
        hint: { key: 'prlog:press-releases' },
      }

      expect(prlog.feeds.getFeedEntry('press-releases', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a pressroom feed over http as its main URL with the id in lowercase', () => {
      const value = 'http://pressroom.prlog.org/Example_Co/latest.xml'
      const expected = 'http://pressroom.prlog.org/example_co/latest.xml'

      expect(getMainFeedUrl(value, [prlog])).toBe(expected)
    })

    it('should write a pressroom id in any case as its lowercase main URL', () => {
      const value = 'https://pressroom.prlog.org/Example_Co/latest.xml'
      const expected = 'https://pressroom.prlog.org/example_co/latest.xml'

      expect(getMainFeedUrl(value, [prlog])).toBe(expected)
    })

    it('should keep a pressroom feed already on its main URL', () => {
      const value = 'https://pressroom.prlog.org/example_co/latest.xml'

      expect(getMainFeedUrl(value, [prlog])).toBe(value)
    })

    it('should keep a tracking query beside the lowercase pressroom id', () => {
      const value = 'https://pressroom.prlog.org/Example_Co/latest.xml?utm_source=example'
      const expected = 'https://pressroom.prlog.org/example_co/latest.xml?utm_source=example'

      expect(getMainFeedUrl(value, [prlog])).toBe(expected)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/Example_Co/latest.xml'

      expect(getMainFeedUrl(value, [prlog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(prlog.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(prlog.pages.readUrl(value)).toBeUndefined()
    })
  })
})
