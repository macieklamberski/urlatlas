import { describe, expect, it } from 'bun:test'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { prlog } from './prlog.js'

const feedClaimValues: Array<string> = []

const edgeFeedClaimValues: Array<string> = [
  'https://pressroom.prlog.org/Example_Co/latest.xml',
  'http://pressroom.prlog.org/Example_Co/latest.xml',
  'https://pressroom.prlog.org/Example_Co/latest.xml?utm_source=example',
]

describe('prlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the press releases hint of %s', (value) => {
      expectFeedHint(prlog, [value, { key: 'prlog:press-releases' }], false)
    })

    it('should return undefined for a pressroom page', () => {
      const value = 'https://pressroom.prlog.org/Example_Co/'

      expect(prlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the pressroom directory', () => {
      const value = 'https://pressroom.prlog.org/latest.xml'

      expect(prlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file of a pressroom', () => {
      const value = 'https://pressroom.prlog.org/Example_Co/rss.xml'

      expect(prlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the main site', () => {
      const value = 'https://www.prlog.org/news/rss.xml'

      expect(prlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a pressroom feed path on the apex host', () => {
      const value = 'https://prlog.org/Example_Co/latest.xml'

      expect(prlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/Example_Co/latest.xml'

      expect(prlog.getFeedHint(value)).toBeUndefined()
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

      expect(prlog.getFeedUrl('press-releases', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a pressroom with its hint', () => {
      const value = { pressroomId: 'Example_Co' }
      const expected: FeedEntry = {
        uri: 'https://pressroom.prlog.org/example_co/latest.xml',
        hint: { key: 'prlog:press-releases' },
      }

      expect(prlog.getFeedEntry('press-releases', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a pressroom feed over http as its main URL with the id in lowercase', () => {
      const value = 'http://pressroom.prlog.org/Example_Co/latest.xml'
      const expected = 'http://pressroom.prlog.org/example_co/latest.xml'

      expect(prlog.getMainFeedUrl(value)).toBe(expected)
    })

    it('should write a pressroom id in any case as its lowercase main URL', () => {
      const value = 'https://pressroom.prlog.org/Example_Co/latest.xml'
      const expected = 'https://pressroom.prlog.org/example_co/latest.xml'

      expect(prlog.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a tracking query beside the lowercase pressroom id', () => {
      const value = 'https://pressroom.prlog.org/Example_Co/latest.xml?utm_source=example'
      const expected = 'https://pressroom.prlog.org/example_co/latest.xml?utm_source=example'

      expect(prlog.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/Example_Co/latest.xml'

      expect(prlog.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
