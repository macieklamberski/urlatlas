import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { redcircle } from './redcircle.js'

const feedClaimValues: Array<string> = [
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
  'http://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000?_gl=1*696p1f*_gcl_au*OTYz.',
]

const edgeFeedClaimValues: Array<string> = [
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/',
]

const pageCases: Array<PageCase> = [
  [
    'https://redcircle.com/shows/japanese-with-alice',
    'slug',
    { host: 'redcircle.com', slug: 'japanese-with-alice', scheme: 'https' },
  ],
  [
    'https://redcircle.com/shows/japanese-with-alice/ep/0af0d3c2',
    'slug',
    { host: 'redcircle.com', slug: 'japanese-with-alice', scheme: 'https' },
  ],
  [
    'https://redcircle.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
    'show',
    { host: 'redcircle.com', showUuid: '7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b', scheme: 'https' },
  ],
  [
    'https://www.redcircle.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b/ep/0af0d3c2',
    'show',
    {
      host: 'www.redcircle.com',
      showUuid: '7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
  'https://redcircle.com/showsx/japanese-with-alice',
  'https://redcircle.com/',
  'not-a-url',
]

describe('redcircle', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the show hint of %s', (value) => {
      const exactRead = redcircle.feeds.readUrl(value)

      const expected: FeedHint = { key: 'redcircle:show' }

      expect(redcircle.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.redcircle.com/'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/extra'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://redcircle.com/shows/00000000-0000-4000-8000-000000000000'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path of a show slug', () => {
      const value = 'https://feeds.redcircle.com/alice-show'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimValues)('should return the show hint of %s', (value) => {
        const expected: FeedHint = { key: 'redcircle:show' }

        expect(redcircle.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { showUuid: '00000000-0000-4000-8000-000000000000' }
      const expected = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.feeds.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should return undefined for the show feed without a show uuid', () => {
      const value = {}

      expect(redcircle.feeds.getFeedUrl('show', { values: value })).toBeUndefined()
    })

    it('should return undefined for the show feed of a show slug', () => {
      const value = { showUuid: 'alice-show' }

      expect(redcircle.feeds.getFeedUrl('show', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { showUuid: '00000000-0000-4000-8000-000000000000' }
      const expected: FeedEntry = {
        uri: 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
        hint: { key: 'redcircle:show' },
      }

      expect(redcircle.feeds.getFeedEntry('show', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'
      const expected = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [redcircle])).toBe(expected)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [redcircle])).toBe(value)
    })

    it('should write a show feed with a trailing slash as its main URL', () => {
      const value = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/'
      const expected = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [redcircle])).toBe(expected)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [redcircle])).toBeUndefined()
    })

    it('should return undefined for a feed path of a show slug', () => {
      const value = 'http://feeds.redcircle.com/alice-show'

      expect(getMainFeedUrl(value, [redcircle])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = redcircle.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(redcircle.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://redcircle.com/Shows/japanese-with-alice'
      const page = redcircle.pages.readUrl(value)

      expect(page?.key).toBe('slug')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
