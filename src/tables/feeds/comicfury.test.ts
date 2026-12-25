import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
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
  ['http://comicfury.com/read/alice/rss', 'http://comicfury.com/read/alice/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.comicfury.com/read/alice/rss', 'https://comicfury.com/read/alice/rss'],
  ['http://www.comicfury.com/read/alice/rss', 'http://comicfury.com/read/alice/rss'],
]

describe('comicfury', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(comicfury, [value, expected], false)
    })

    it('should return undefined for a comic page', () => {
      const value = 'https://alice.thecomicseries.com/comics/1'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a reader page', () => {
      const value = 'https://comicfury.com/read/alice/archive'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comic profile page', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=alice'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the comic feed path on comicfury.com', () => {
      const value = 'https://comicfury.com/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the reader feed path on a comic host', () => {
      const value = 'https://alice.thecomicseries.com/read/bob/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a subdomain of comicfury.com', () => {
      const value = 'https://alice.comicfury.com/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www subdomain of a comic domain', () => {
      const value = 'https://www.thecomicseries.com/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex of a comic domain', () => {
      const value = 'https://thecomicseries.com/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.alice.thecomicseries.com/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return the reader hint for a comic name with a hyphen', () => {
      const value = 'https://comicfury.com/read/alice-comic/rss'
      const expected: FeedHint = { key: 'comicfury:reader' }

      expect(comicfury.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a reader feed of a comic name with an underscore', () => {
      const value = 'https://comicfury.com/read/alice_comic/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    it('should return the comic hint for a comic host with a hyphen', () => {
      const value = 'https://alice-comic.thecomicseries.com/rss'
      const expected: FeedHint = { key: 'comicfury:comic' }

      expect(comicfury.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a comic feed on a host with an underscore', () => {
      const value = 'https://alice_comic.thecomicseries.com/rss'

      expect(comicfury.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(comicfury, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the comic feed of a comic site', () => {
      const value = 'https://alice.webcomic.ws/comics/1'
      const expected = 'https://alice.webcomic.ws/rss'
      const pageFeeds = comicfury.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic')).toBe(expected)
    })

    it('should keep the scheme of an http comic site', () => {
      const value = 'http://alice.webcomic.ws/comics/1'
      const expected = 'http://alice.webcomic.ws/rss'
      const pageFeeds = comicfury.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic')).toBe(expected)
    })

    it('should build the comic feed on the comic host given for a profile page', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=alice'
      const params = { host: 'alice.thecomicseries.com' }
      const expected = 'https://alice.thecomicseries.com/rss'
      const pageFeeds = comicfury.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should build the comic feed on thecomicseries.com from the comic name of a profile page', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=alice'
      const params = { comic: 'alice' }
      const expected = 'https://alice.thecomicseries.com/rss'
      const pageFeeds = comicfury.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http profile page with the comic name', () => {
      const value = 'http://comicfury.com/comicprofile.php?url=alice'
      const params = { comic: 'alice' }
      const expected = 'http://alice.thecomicseries.com/rss'
      const pageFeeds = comicfury.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should build the reader feed of a comic', () => {
      const value = { comic: 'alice' }
      const expected = 'https://comicfury.com/read/alice/rss'

      expect(comicfury.getFeedUrl('reader', { values: value })).toBe(expected)
    })

    it('should build the reader feed on comicfury.com over http from an http www page', () => {
      const value = 'http://www.comicfury.com/read/alice'
      const params = { comic: 'alice' }
      const expected = 'http://comicfury.com/read/alice/rss'
      const pageFeeds = comicfury.forSite(value)

      expect(pageFeeds?.getFeedUrl('reader', { values: params })).toBe(expected)
    })

    it('should return undefined for the reader feed of a comic name with an underscore', () => {
      const value = { comic: 'alice_comic' }

      expect(comicfury.getFeedUrl('reader', { values: value })).toBeUndefined()
    })

    it('should return undefined for the comic feed on a comic host with an underscore', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=alice_comic'
      const params = { host: 'alice_comic.thecomicseries.com' }
      const pageFeeds = comicfury.forSite(value)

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
      const pageFeeds = comicfury.forSite(value)

      expect(pageFeeds?.getFeedEntry('comic')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(comicfury, [value, expected], false)
    })

    it('should write a reader feed with a trailing slash as its main URL', () => {
      const value = 'http://www.comicfury.com/read/alice/rss/'
      const expected = 'http://comicfury.com/read/alice/rss'

      expect(comicfury.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a comic feed over https', () => {
      const value = 'https://alice.thecomicseries.com/rss'

      expect(comicfury.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a comic feed over http', () => {
      const value = 'http://alice.thecomicseries.com/rss'

      expect(comicfury.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a comic feed on another comic domain', () => {
      const value = 'https://alice.webcomic.ws/rss'

      expect(comicfury.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a reader feed of a comic name with an underscore', () => {
      const value = 'http://www.comicfury.com/read/alice_comic/rss'

      expect(comicfury.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should drop www in front of a comic under http', () => {
      const value = 'http://www.alice.thecomicseries.com/rss'
      const expected = 'http://alice.thecomicseries.com/rss'

      expect(comicfury.getMainFeedUrl(value)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(comicfury, [value, expected], true)
      })
    })
  })
})
