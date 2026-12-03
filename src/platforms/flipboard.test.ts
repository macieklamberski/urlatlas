import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { flipboard } from './flipboard.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://flipboard.com/@BobWrites.rss', { key: 'flipboard:profile' }],
  ['http://flipboard.com/@AliceDrives.rss', { key: 'flipboard:profile' }],
  [
    'https://flipboard.com/@davesaves/quiet-coastal-towns-worth-a-long-weekend-m7q2xk9vd4rt8bn3.rss',
    { key: 'flipboard:magazine' },
  ],
  [
    'https://flipboard.com/@carol3abc/cocina-espa%C3%B1ola-de-invierno-q4v8kz2mw.rss',
    { key: 'flipboard:magazine' },
  ],
  ['https://flipboard.com/topic/africanculture.rss', { key: 'flipboard:topic' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.flipboard.com/@AliceDrives.rss', { key: 'flipboard:profile' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://flipboard.com/@AliceDrives.rss', 'https://flipboard.com/@AliceDrives.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.flipboard.com/@AliceDrives.rss', 'https://flipboard.com/@AliceDrives.rss'],
]

const feedMainUrls = [
  'https://flipboard.com/@BobWrites.rss',
  'https://flipboard.com/@carol3abc/cocina-espa%C3%B1ola-de-invierno-q4v8kz2mw.rss',
  'https://flipboard.com/topic/africanculture.rss',
]

const feedLeftAloneUrls = ['https://flipboard.com/@BobWrites', 'https://example.com/@BobWrites.rss']

const pageCases: Array<PageCase> = [
  ['https://flipboard.com/@example', 'profile', { username: 'example' }],
  ['https://flipboard.com/@ExampleNews', 'profile', { username: 'ExampleNews' }],
  ['https://flipboard.com/@example/followers', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/following', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/magazines', 'profile', { username: 'example' }],
  [
    'https://flipboard.com/@example/business-arsskhdiz',
    'magazine',
    { username: 'example', magazine: 'business-arsskhdiz' },
  ],
  [
    'https://flipboard.com/@example/the-fight-against-racism-1hgl9qashpnbq7av',
    'magazine',
    { username: 'example', magazine: 'the-fight-against-racism-1hgl9qashpnbq7av' },
  ],
  ['https://flipboard.com/topic/technology', 'topic', { topic: 'technology' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://flipboard.com/Topic/technology', 'topic', { topic: 'technology' }],
  ['https://flipboard.com/@example/', 'profile', { username: 'example' }],
  ['https://www.flipboard.com/@example', 'profile', { username: 'example' }],
  ['https://flipboard.com/@example/Followers', 'profile', { username: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://flipboard.com/topic',
  'https://flipboard.com/@example/business-arsskhdiz/a-lx3ygqVrTUGLodLkg_7x2g',
  'https://flipboard.com/explore',
  'https://flipboard.com/section/technology',
  'https://flipboard.com/signup',
  'https://flipboard.com/@',
  'https://flipboard.com/',
  'https://example.com/@example',
  'not-a-url',
]

describe('flipboard', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = flipboard.feeds.readUrl(value)

      expect(flipboard.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://flipboard.com/@BobWrites'

      expect(flipboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a magazine page', () => {
      const value = 'https://flipboard.com/@erincooks/sourdough-k3w8q2xvr'

      expect(flipboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://flipboard.com/topic/africanculture'

      expect(flipboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an article page', () => {
      const value = 'https://flipboard.com/@erincooks/sourdough-k3w8q2xvr/a-lx3ygqVrTUGLodLkg_7x2g'

      expect(flipboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an article path that ends in .rss', () => {
      const value =
        'https://flipboard.com/@erincooks/sourdough-k3w8q2xvr/a-lx3ygqVrTUGLodLkg_7x2g.rss'

      expect(flipboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without the @ of a profile', () => {
      const value = 'https://flipboard.com/BobWrites.rss'

      expect(flipboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/@BobWrites.rss'

      expect(flipboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the profile hint for a feed path under a profile tab', () => {
      const value = 'https://flipboard.com/@BobWrites/followers.rss'
      const expected: FeedHint = { key: 'flipboard:profile' }

      expect(flipboard.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a topic feed with its route in another letter case', () => {
      const value = 'https://flipboard.com/Topic/aiart.rss'

      expect(flipboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(flipboard.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a profile', () => {
      const value = { username: 'BobWrites' }
      const expected = 'https://flipboard.com/@BobWrites.rss'

      expect(flipboard.feeds.getFeedUrl('profile', { values: value })).toBe(expected)
    })

    it('should build the feed of a magazine', () => {
      const value = {
        username: 'erincooks',
        magazine: 'sourdough-k3w8q2xvr',
      }
      const expected = 'https://flipboard.com/@erincooks/sourdough-k3w8q2xvr.rss'

      expect(flipboard.feeds.getFeedUrl('magazine', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII letter in a magazine slug', () => {
      const value = {
        username: 'carol3abc',
        magazine: 'cocina-española',
      }
      const expected = 'https://flipboard.com/@carol3abc/cocina-espa%C3%B1ola.rss'

      expect(flipboard.feeds.getFeedUrl('magazine', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = { topic: 'africanculture' }
      const expected = 'https://flipboard.com/topic/africanculture.rss'

      expect(flipboard.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should encode a space in a topic', () => {
      const value = { topic: 'street food' }
      const expected = 'https://flipboard.com/topic/street%20food.rss'

      expect(flipboard.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should return undefined for the magazine feed without a magazine', () => {
      const value = { username: 'erincooks' }

      expect(flipboard.feeds.getFeedUrl('magazine', { values: value })).toBeUndefined()
    })

    it('should return undefined for the profile feed without a username', () => {
      const value = {}

      expect(flipboard.feeds.getFeedUrl('profile', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = flipboard.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [flipboard])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = flipboard.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [flipboard])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [flipboard])).toBeUndefined()
    })

    it('should write a feed path under a profile tab as the profile feed', () => {
      const value = 'https://www.flipboard.com/@BobWrites/magazines.rss'
      const expected = 'https://flipboard.com/@BobWrites.rss'

      expect(getMainFeedUrl(value, [flipboard])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [flipboard])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://flipboard.com/Topic/technology'
      const page = flipboard.pages.readUrl(value)

      expect(page?.key).toBe('topic')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = flipboard.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(flipboard.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = flipboard.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
