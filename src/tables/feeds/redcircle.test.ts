import { describe, expect, it } from 'bun:test'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { redcircle } from './redcircle.js'

const feedClaimValues: Array<string> = [
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
  'http://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000?_gl=1*696p1f*_gcl_au*OTYz.',
]

const edgeFeedClaimValues: Array<string> = [
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/',
]

describe('redcircle', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the show hint of %s', (value) => {
      expectFeedHint(redcircle, [value, { key: 'redcircle:show' }], false)
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.redcircle.com/'

      expect(redcircle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/extra'

      expect(redcircle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://redcircle.com/shows/00000000-0000-4000-8000-000000000000'

      expect(redcircle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path of a show slug', () => {
      const value = 'https://feeds.redcircle.com/alice-show'

      expect(redcircle.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimValues)('should return the show hint of %s', (value) => {
        expectFeedHint(redcircle, [value, { key: 'redcircle:show' }], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { showUuid: '00000000-0000-4000-8000-000000000000' }
      const expected = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should return undefined for the show feed of a show slug', () => {
      const value = { showUuid: 'alice-show' }

      expect(redcircle.getFeedUrl('show', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { showUuid: '00000000-0000-4000-8000-000000000000' }
      const expected: FeedEntry = {
        uri: 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
        hint: { key: 'redcircle:show' },
      }

      expect(redcircle.getFeedEntry('show', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'
      const expected = 'http://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.getMainFeedUrl(value)).toBe(expected)
    })

    it('should write a show feed with a trailing slash as its main URL', () => {
      const value = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/'
      const expected = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed path of a show slug', () => {
      const value = 'http://feeds.redcircle.com/alice-show'

      expect(redcircle.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
