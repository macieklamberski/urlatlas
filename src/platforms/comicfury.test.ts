import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { comicfury } from './comicfury.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.thecomicseries.com/rss', { key: 'comicfury:comic' }],
  ['http://alice.thecomicseries.com/rss', { key: 'comicfury:comic' }],
  ['https://alice.thecomicstrip.org/rss', { key: 'comicfury:comic' }],
  ['https://alice.cfw.me/rss', { key: 'comicfury:comic' }],
  ['https://comicfury.com/read/alice/rss', { key: 'comicfury:reader' }],
  ['http://comicfury.com/read/alice/rss', { key: 'comicfury:reader' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.thecomicseries.com/rss/', { key: 'comicfury:comic' }],
  ['https://alice.the-comic.org/rss/', { key: 'comicfury:comic' }],
  ['https://alice.webcomic.ws/rss/', { key: 'comicfury:comic' }],
  ['https://www.comicfury.com/read/alice/rss', { key: 'comicfury:reader' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://comicfury.com/read/alice/rss', 'https://comicfury.com/read/alice/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.comicfury.com/read/alice/rss', 'https://comicfury.com/read/alice/rss'],
  ['http://www.comicfury.com/read/alice/rss', 'https://comicfury.com/read/alice/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://comicfury.com/comicprofile.php?url=bobcomic', 'profile', { comic: 'bobcomic' }],
  ['https://comicfury.com/read/alicecomic/comics/1', 'reader', { comic: 'alicecomic' }],
  ['https://comicfury.com/read/alicecomic/archive', 'reader', { comic: 'alicecomic' }],
  [
    'https://carolcomic.thecomicseries.com/',
    'comic',
    { comic: 'carolcomic', domain: 'thecomicseries.com', scheme: 'https' },
  ],
  [
    'https://carolcomic.thecomicstrip.org/',
    'comic',
    { comic: 'carolcomic', domain: 'thecomicstrip.org', scheme: 'https' },
  ],
  [
    'https://carolcomic.the-comic.org/comics/1',
    'comic',
    { comic: 'carolcomic', domain: 'the-comic.org', scheme: 'https' },
  ],
  [
    'https://carolcomic.webcomic.ws/archive',
    'comic',
    { comic: 'carolcomic', domain: 'webcomic.ws', scheme: 'https' },
  ],
  [
    'https://carolcomic.cfw.me/',
    'comic',
    { comic: 'carolcomic', domain: 'cfw.me', scheme: 'https' },
  ],
  [
    'http://alice.thecomicseries.com/comics/1',
    'comic',
    { comic: 'alice', domain: 'thecomicseries.com', scheme: 'http' },
  ],
  [
    'https://carolcomic.thecomicstrip.org/comics/1',
    'comic',
    { comic: 'carolcomic', domain: 'thecomicstrip.org', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.comicfury.com/read/alicecomic', 'reader', { comic: 'alicecomic' }],
]

const refusedPageValues: Array<string> = [
  'https://www.thecomicseries.com/',
  'https://a.carolcomic.thecomicseries.com/',
  'https://comicfury.com/comicprofile.php',
  'https://comicfury.com/comicprofile.php?url=example.com%2Fpath',
  'https://comicfury.com/read/example.com',
  'https://comicfury.com/forum/read/carolcomic',
  'https://comicfury.com/forum/comicprofile.php?url=carolcomic',
  'https://comicfury.com/search.php',
  'https://example.com/read/carolcomic',
  'https://example.com/',
  'not-a-url',
  'https://carol_comic.thecomicseries.com/',
  'https://thecomicseries.com/',
]

describe('comicfury', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = comicfury.feeds.readUrl(value)

      expect(comicfury.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a comic page', () => {
      const value = 'https://alice.thecomicseries.com/comics/1'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a reader page', () => {
      const value = 'https://comicfury.com/read/alice/archive'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comic profile page', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=alice'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the comic feed path on comicfury.com', () => {
      const value = 'https://comicfury.com/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the reader feed path on a comic host', () => {
      const value = 'https://alice.thecomicseries.com/read/bob/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a subdomain of comicfury.com', () => {
      const value = 'https://alice.comicfury.com/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www subdomain of a comic domain', () => {
      const value = 'https://www.thecomicseries.com/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex of a comic domain', () => {
      const value = 'https://thecomicseries.com/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.alice.thecomicseries.com/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the reader hint for a comic name with a hyphen', () => {
      const value = 'https://comicfury.com/read/alice-comic/rss'
      const expected: FeedHint = { key: 'comicfury:reader' }

      expect(comicfury.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a reader feed of a comic name with an underscore', () => {
      const value = 'https://comicfury.com/read/alice_comic/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the comic hint for a comic host with a hyphen', () => {
      const value = 'https://alice-comic.thecomicseries.com/rss'
      const expected: FeedHint = { key: 'comicfury:comic' }

      expect(comicfury.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a comic feed on a host with an underscore', () => {
      const value = 'https://alice_comic.thecomicseries.com/rss'

      expect(comicfury.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(comicfury.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the comic feed of a comic site', () => {
      const value = 'https://alice.webcomic.ws/comics/1'
      const expected = 'https://alice.webcomic.ws/rss'
      const pageFeeds = comicfury.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic')).toBe(expected)
    })

    it('should keep the scheme of an http comic site', () => {
      const value = 'http://alice.webcomic.ws/comics/1'
      const expected = 'http://alice.webcomic.ws/rss'
      const pageFeeds = comicfury.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic')).toBe(expected)
    })

    it('should build the comic feed on the comic host given for a profile page', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=alice'
      const params = { host: 'alice.thecomicseries.com' }
      const expected = 'https://alice.thecomicseries.com/rss'
      const pageFeeds = comicfury.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should build the comic feed on thecomicseries.com from the comic name of a profile page', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=alice'
      const params = { comic: 'alice' }
      const expected = 'https://alice.thecomicseries.com/rss'
      const pageFeeds = comicfury.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http profile page with the comic name', () => {
      const value = 'http://comicfury.com/comicprofile.php?url=alice'
      const params = { comic: 'alice' }
      const expected = 'http://alice.thecomicseries.com/rss'
      const pageFeeds = comicfury.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should return undefined for the comic feed without the page of a comic', () => {
      const value = 'comic'

      expect(comicfury.feeds.getFeedUrl(value)).toBeUndefined()
    })

    it('should build the reader feed of a comic', () => {
      const value = { comic: 'alice' }
      const expected = 'https://comicfury.com/read/alice/rss'

      expect(comicfury.feeds.getFeedUrl('reader', { values: value })).toBe(expected)
    })

    it('should build the reader feed on comicfury.com over https from an http www page', () => {
      const value = 'http://www.comicfury.com/read/alice'
      const params = { comic: 'alice' }
      const expected = 'https://comicfury.com/read/alice/rss'
      const pageFeeds = comicfury.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('reader', { values: params })).toBe(expected)
    })

    it('should return undefined for the reader feed without a comic', () => {
      const value = {}

      expect(comicfury.feeds.getFeedUrl('reader', { values: value })).toBeUndefined()
    })

    it('should return undefined for the reader feed of a comic name with an underscore', () => {
      const value = { comic: 'alice_comic' }

      expect(comicfury.feeds.getFeedUrl('reader', { values: value })).toBeUndefined()
    })

    it('should return undefined for the comic feed on a comic host with an underscore', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=alice_comic'
      const params = { host: 'alice_comic.thecomicseries.com' }
      const pageFeeds = comicfury.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the comic feed of a comic site with its hint', () => {
      const value = 'https://alice.thecomicseries.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.thecomicseries.com/rss',
        hint: { key: 'comicfury:comic' },
      }
      const pageFeeds = comicfury.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('comic')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = comicfury.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [comicfury])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a reader feed already on its main URL', () => {
      const value = 'https://comicfury.com/read/alice/rss'

      expect(getMainFeedUrl(value, [comicfury])).toBe(value)
    })

    it('should write a reader feed with a trailing slash as its main URL', () => {
      const value = 'http://www.comicfury.com/read/alice/rss/'
      const expected = 'https://comicfury.com/read/alice/rss'

      expect(getMainFeedUrl(value, [comicfury])).toBe(expected)
    })

    it('should keep a comic feed over https', () => {
      const value = 'https://alice.thecomicseries.com/rss'

      expect(getMainFeedUrl(value, [comicfury])).toBe(value)
    })

    it('should keep a comic feed over http', () => {
      const value = 'http://alice.thecomicseries.com/rss'

      expect(getMainFeedUrl(value, [comicfury])).toBe(value)
    })

    it('should keep a comic feed on another comic domain', () => {
      const value = 'https://alice.webcomic.ws/rss'

      expect(getMainFeedUrl(value, [comicfury])).toBe(value)
    })

    it('should return undefined for a reader feed of a comic name with an underscore', () => {
      const value = 'http://www.comicfury.com/read/alice_comic/rss'

      expect(getMainFeedUrl(value, [comicfury])).toBeUndefined()
    })

    it('should drop www in front of a comic under http', () => {
      const value = 'http://www.alice.thecomicseries.com/rss'
      const expected = 'http://alice.thecomicseries.com/rss'

      expect(getMainFeedUrl(value, [comicfury])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [comicfury])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = comicfury.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(comicfury.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://comicfury.com/Comicprofile.php?url=bobcomic'
      const page = comicfury.pages.readUrl(value)

      expect(page?.key).toBe('profile')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = comicfury.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
