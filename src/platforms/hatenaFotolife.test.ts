import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { hatenaFotolife } from './hatenaFotolife.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://f.hatena.ne.jp/alice_photos/rss', { key: 'hatena-fotolife:photos' }],
  ['https://f.hatena.ne.jp/bob%2Dcam/rss', { key: 'hatena-fotolife:photos' }],
  ['http://f.hatena.ne.jp/alice_photos/rss', { key: 'hatena-fotolife:photos' }],
  ['https://f.hatena.ne.jp/carolshots/rss?model=SC%2D04F', { key: 'hatena-fotolife:model' }],
  [
    'https://f.hatena.ne.jp/erin%2Drope%2Dworks/%E3%83%AD%E3%83%BC%E3%83%97%E3%82%AC%E3%83%BC%E3%83%89/rss',
    { key: 'hatena-fotolife:folder' },
  ],
  [
    'https://f.hatena.ne.jp/dave%2Dlens/%E3%83%96%E3%83%AD%E6%B4%BB/rss',
    { key: 'hatena-fotolife:folder' },
  ],
  [
    'https://f.hatena.ne.jp/dave%2Dlens/t/%E3%82%BF%E3%82%A4%E3%83%88%E3%83%AB?mode=rss',
    { key: 'hatena-fotolife:tag' },
  ],
  ['https://f.hatena.ne.jp/alice_photos/favorite?mode=rss', { key: 'hatena-fotolife:stars' }],
  [
    'https://f.hatena.ne.jp/alice_photos/starfriends?mode=rss',
    { key: 'hatena-fotolife:star-friends' },
  ],
  ['https://f.hatena.ne.jp/userlist?mode=rss', { key: 'hatena-fotolife:recent' }],
  ['http://f.hatena.ne.jp/userlist?mode=rss', { key: 'hatena-fotolife:recent' }],
  ['https://f.hatena.ne.jp/model/Example%20Camera?mode=rss', { key: 'hatena-fotolife:site-model' }],
  ['https://f.hatena.ne.jp/focallength/14.30?mode=rss', { key: 'hatena-fotolife:focal-length' }],
  ['https://f.hatena.ne.jp/fotocolor/wg?mode=rss', { key: 'hatena-fotolife:color' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.f.hatena.ne.jp/alice_photos/rss', { key: 'hatena-fotolife:photos' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://f.hatena.ne.jp/kumapu-/rss', 'https://f.hatena.ne.jp/kumapu%2D/rss'],
  ['https://f.hatena.ne.jp/kumapu-/blog/rss', 'https://f.hatena.ne.jp/kumapu%2D/blog/rss'],
  ['http://f.hatena.ne.jp/alice_photos/rss', 'https://f.hatena.ne.jp/alice_photos/rss'],
  ['http://f.hatena.ne.jp/userlist?mode=rss', 'https://f.hatena.ne.jp/userlist?mode=rss'],
  [
    'http://f.hatena.ne.jp/model/Example%20Camera?mode=rss',
    'https://f.hatena.ne.jp/model/Example%20Camera?mode=rss',
  ],
  [
    'http://f.hatena.ne.jp/focallength/14.30?mode=rss',
    'https://f.hatena.ne.jp/focallength/14.30?mode=rss',
  ],
  ['http://f.hatena.ne.jp/fotocolor/wg?mode=rss', 'https://f.hatena.ne.jp/fotocolor/wg?mode=rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.f.hatena.ne.jp/alice_photos/rss', 'https://f.hatena.ne.jp/alice_photos/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://f.hatena.ne.jp/userlist', 'userlist', {}],
  ['https://f.hatena.ne.jp/model/Example%20Camera', 'site-model', { model: 'Example Camera' }],
  ['https://f.hatena.ne.jp/focallength/14.30', 'focal-length', { focalLength: '14.30' }],
  ['https://f.hatena.ne.jp/fotocolor/wg', 'color', { color: 'wg' }],
  ['https://f.hatena.ne.jp/model', 'user', { username: 'model' }],
  [
    'https://f.hatena.ne.jp/dave%2Dlens/t/%E3%82%BF%E3%82%A4%E3%83%88%E3%83%AB',
    'tag',
    { username: 'dave-lens', tag: 'タイトル' },
  ],
  ['https://f.hatena.ne.jp/alice_photos/t', 'user', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/t/', 'user', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/favorite', 'favorite', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/starfriends', 'star-friends', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/rss/', 'user', { username: 'alice_photos' }],
  [
    'https://f.hatena.ne.jp/alice_photos/trip/',
    'folder',
    { username: 'alice_photos', folder: 'trip' },
  ],
  [
    'https://f.hatena.ne.jp/alice_photos/trip/rss',
    'folder',
    { username: 'alice_photos', folder: 'trip' },
  ],
  ['https://f.hatena.ne.jp/alice_photos/trip', 'user', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/20201010101010/', 'user', { username: 'alice_photos' }],
  [
    'https://f.hatena.ne.jp/alice_photos/?model=DMC%2DGX7MK2',
    'model',
    { username: 'alice_photos', model: 'DMC-GX7MK2' },
  ],
  ['https://f.hatena.ne.jp/alice_photos/', 'user', { username: 'alice_photos' }],
  [
    'https://f.hatena.ne.jp/alice/rss?model=iPhone+12+Pro+Max',
    'model',
    { username: 'alice', model: 'iPhone 12 Pro Max' },
  ],
  [
    'https://f.hatena.ne.jp/alice/rss?model=FinePixViewer%20Lite%20Ver.4.2',
    'model',
    { username: 'alice', model: 'FinePixViewer Lite Ver.4.2' },
  ],
  [
    'https://f.hatena.ne.jp/carolshots/rss?model=SC%2D04F',
    'model',
    { username: 'carolshots', model: 'SC-04F' },
  ],
  ['https://f.hatena.ne.jp/alice_photos/20201010101010', 'user', { username: 'alice_photos' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://f.hatena.ne.jp/alice/anime/rss/', 'folder', { username: 'alice', folder: 'anime' }],
]

const refusedPageValues: Array<string> = [
  'https://f.hatena.ne.jp/123abc/',
  'https://f.hatena.ne.jp/',
  'https://d.hatena.ne.jp/alice_photos/',
  'not-a-url',
]

describe('hatenaFotolife', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = hatenaFotolife.feeds.readUrl(value)

      expect(hatenaFotolife.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://f.hatena.ne.jp/alice_photos/'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a camera model page', () => {
      const value = 'https://f.hatena.ne.jp/alice_photos/?model=DMC%2DGX7MK2'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://f.hatena.ne.jp/dave%2Dlens/t/%E3%82%BF%E3%82%A4%E3%83%88%E3%83%AB'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a stars page', () => {
      const value = 'https://f.hatena.ne.jp/alice_photos/favorite'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the userlist page', () => {
      const value = 'https://f.hatena.ne.jp/userlist'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site-wide camera model page', () => {
      const value = 'https://f.hatena.ne.jp/model/Example%20Camera'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a stars page in a mode no row names', () => {
      const value = 'https://f.hatena.ne.jp/alice_photos/favorite?mode=atom'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed without a tag', () => {
      const value = 'https://f.hatena.ne.jp/alice_photos/t/?mode=rss'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a user', () => {
      const value = 'https://f.hatena.ne.jp/rss'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another Hatena host', () => {
      const value = 'https://d.hatena.ne.jp/alice_photos/rss'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice_photos/rss'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = 'https://f.hatena.ne.jp/123abc/rss'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a photo id in place of the folder', () => {
      const value = 'https://f.hatena.ne.jp/alice_photos/20240101120000/rss'

      expect(hatenaFotolife.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(hatenaFotolife.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should escape a hyphen in the user of the photos feed', () => {
      const value = { username: 'kumapu-' }
      const expected = 'https://f.hatena.ne.jp/kumapu%2D/rss'

      expect(hatenaFotolife.feeds.getFeedUrl('photos', { values: value })).toBe(expected)
    })

    it('should escape every mark in a folder and its user', () => {
      const value = {
        username: 'kumapu-',
        folder: 'trip.2007',
      }
      const expected = 'https://f.hatena.ne.jp/kumapu%2D/trip%2E2007/rss'

      expect(hatenaFotolife.feeds.getFeedUrl('folder', { values: value })).toBe(expected)
    })

    it('should escape a tag in uppercase hex', () => {
      const value = {
        username: 'alice',
        tag: '猫 (cat)',
      }
      const expected = 'https://f.hatena.ne.jp/alice/t/%E7%8C%AB%20%28cat%29?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should keep an escape that decodes to no character in a folder', () => {
      const value = {
        username: 'alice',
        folder: 'a%E0%A4',
      }
      const expected = 'https://f.hatena.ne.jp/alice/a%E0%A4/rss'

      expect(hatenaFotolife.feeds.getFeedUrl('folder', { values: value })).toBe(expected)
    })

    it('should keep a hyphen in the user of the stars feed', () => {
      const value = { username: 'kumapu-' }
      const expected = 'https://f.hatena.ne.jp/kumapu-/favorite?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('stars', { values: value })).toBe(expected)
    })

    it('should escape the user of a feed built for a site', () => {
      const value = 'https://f.hatena.ne.jp/kumapu-/'
      const params = { username: 'kumapu-' }
      const expected = 'https://f.hatena.ne.jp/kumapu%2D/rss'
      const pageFeeds = hatenaFotolife.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('photos', { values: params })).toBe(expected)
    })

    it('should build the photos feed of a user', () => {
      const value = { username: 'alice_photos' }
      const expected = 'https://f.hatena.ne.jp/alice_photos/rss'

      expect(hatenaFotolife.feeds.getFeedUrl('photos', { values: value })).toBe(expected)
    })

    it('should keep an escaped hyphen in the user of the photos feed escaped', () => {
      const value = { username: 'bob%2Dcam' }
      const expected = 'https://f.hatena.ne.jp/bob%2Dcam/rss'

      expect(hatenaFotolife.feeds.getFeedUrl('photos', { values: value })).toBe(expected)
    })

    it('should return undefined for the photos feed of a username that starts with a digit', () => {
      const value = { username: '123abc' }

      expect(hatenaFotolife.feeds.getFeedUrl('photos', { values: value })).toBeUndefined()
    })

    it('should return undefined for the folder feed of a photo id in place of the folder', () => {
      const value = {
        username: 'alice_photos',
        folder: '20240101120000',
      }

      expect(hatenaFotolife.feeds.getFeedUrl('folder', { values: value })).toBeUndefined()
    })

    it('should return undefined for the photos feed without a username', () => {
      const value = {}

      expect(hatenaFotolife.feeds.getFeedUrl('photos', { values: value })).toBeUndefined()
    })

    it('should build the camera model feed of a user with a space in the model', () => {
      const value = {
        username: 'carolshots',
        model: 'Example Camera',
      }
      const expected = 'https://f.hatena.ne.jp/carolshots/rss?model=Example%20Camera'

      expect(hatenaFotolife.feeds.getFeedUrl('model', { values: value })).toBe(expected)
    })

    it('should return undefined for the camera model feed without a model', () => {
      const value = { username: 'carolshots' }

      expect(hatenaFotolife.feeds.getFeedUrl('model', { values: value })).toBeUndefined()
    })

    it('should build the feed of a folder', () => {
      const value = {
        username: 'alice_photos',
        folder: 'holiday',
      }
      const expected = 'https://f.hatena.ne.jp/alice_photos/holiday/rss'

      expect(hatenaFotolife.feeds.getFeedUrl('folder', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII folder', () => {
      const value = {
        username: 'alice_photos',
        folder: 'ブロ活',
      }
      const expected = 'https://f.hatena.ne.jp/alice_photos/%E3%83%96%E3%83%AD%E6%B4%BB/rss'

      expect(hatenaFotolife.feeds.getFeedUrl('folder', { values: value })).toBe(expected)
    })

    it('should keep an escaped folder escaped once', () => {
      const value = {
        username: 'alice_photos',
        folder: '%E3%83%96%E3%83%AD%E6%B4%BB',
      }
      const expected = 'https://f.hatena.ne.jp/alice_photos/%E3%83%96%E3%83%AD%E6%B4%BB/rss'

      expect(hatenaFotolife.feeds.getFeedUrl('folder', { values: value })).toBe(expected)
    })

    it('should build the feed of a non-ASCII tag', () => {
      const value = {
        username: 'alice_photos',
        tag: 'タイトル',
      }
      const expected =
        'https://f.hatena.ne.jp/alice_photos/t/%E3%82%BF%E3%82%A4%E3%83%88%E3%83%AB?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the stars feed of a user', () => {
      const value = { username: 'alice_photos' }
      const expected = 'https://f.hatena.ne.jp/alice_photos/favorite?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('stars', { values: value })).toBe(expected)
    })

    it('should build the Star Friends feed of a user', () => {
      const value = { username: 'alice_photos' }
      const expected = 'https://f.hatena.ne.jp/alice_photos/starfriends?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('star-friends', { values: value })).toBe(expected)
    })

    it('should build the newest photos feed', () => {
      const expected = 'https://f.hatena.ne.jp/userlist?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('recent')).toBe(expected)
    })

    it('should build the site-wide feed of a camera model with a space', () => {
      const value = { model: 'Example Camera' }
      const expected = 'https://f.hatena.ne.jp/model/Example%20Camera?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('site-model', { values: value })).toBe(expected)
    })

    it('should keep an escaped percent sign and non-ASCII escapes in a camera model', () => {
      const value = { model: '100%25%20%E6%A9%9F' }
      const expected = 'https://f.hatena.ne.jp/model/100%25%20%E6%A9%9F?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('site-model', { values: value })).toBe(expected)
    })

    it('should build the feed of a focal length', () => {
      const value = { focalLength: '14.30' }
      const expected = 'https://f.hatena.ne.jp/focallength/14.30?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('focal-length', { values: value })).toBe(expected)
    })

    it('should build the feed of a color', () => {
      const value = { color: 'wg' }
      const expected = 'https://f.hatena.ne.jp/fotocolor/wg?mode=rss'

      expect(hatenaFotolife.feeds.getFeedUrl('color', { values: value })).toBe(expected)
    })

    it('should return undefined for the color feed without a color', () => {
      const value = {}

      expect(hatenaFotolife.feeds.getFeedUrl('color', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = hatenaFotolife.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [hatenaFotolife])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a photos feed already on its main URL', () => {
      const value = 'https://f.hatena.ne.jp/alice_photos/rss'

      expect(getMainFeedUrl(value, [hatenaFotolife])).toBe(value)
    })

    it('should keep the newest photos feed already on its main URL', () => {
      const value = 'https://f.hatena.ne.jp/userlist?mode=rss'

      expect(getMainFeedUrl(value, [hatenaFotolife])).toBe(value)
    })

    it('should return undefined for a user page over http', () => {
      const value = 'http://f.hatena.ne.jp/alice_photos/'

      expect(getMainFeedUrl(value, [hatenaFotolife])).toBeUndefined()
    })

    it('should return undefined for a feed on another Hatena host', () => {
      const value = 'http://d.hatena.ne.jp/alice_photos/rss'

      expect(getMainFeedUrl(value, [hatenaFotolife])).toBeUndefined()
    })

    it('should return undefined for a username that starts with a digit over http', () => {
      const value = 'http://f.hatena.ne.jp/123abc/rss'

      expect(getMainFeedUrl(value, [hatenaFotolife])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [hatenaFotolife])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://f.hatena.ne.jp/alice/Favorite'
      const page = hatenaFotolife.pages.readUrl(value)

      expect(page?.key).toBe('favorite')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = hatenaFotolife.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(hatenaFotolife.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = hatenaFotolife.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
