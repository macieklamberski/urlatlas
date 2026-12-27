import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { hatenaBookmark } from './hatenaBookmark.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://b.hatena.ne.jp/hotentry.rss', { key: 'hatena-bookmark:hot' }],
  ['https://b.hatena.ne.jp/hotentry/all.rss', { key: 'hatena-bookmark:hot' }],
  ['https://b.hatena.ne.jp/hotentry/life.rss', { key: 'hatena-bookmark:hot-category' }],
  ['http://b.hatena.ne.jp/hotentry/life.rss', { key: 'hatena-bookmark:hot-category' }],
  ['https://b.hatena.ne.jp/entrylist.rss', { key: 'hatena-bookmark:new' }],
  ['https://b.hatena.ne.jp/entrylist/all.rss', { key: 'hatena-bookmark:new' }],
  ['https://b.hatena.ne.jp/entrylist/entertainment.rss', { key: 'hatena-bookmark:new-category' }],
  ['http://b.hatena.ne.jp/entrylist/entertainment.rss', { key: 'hatena-bookmark:new-category' }],
  ['https://b.hatena.ne.jp/q/%E8%A1%8C%E6%94%BF?mode=rss', { key: 'hatena-bookmark:search' }],
  ['https://b.hatena.ne.jp/q/セキュリティ?mode=rss', { key: 'hatena-bookmark:search' }],
  ['https://b.hatena.ne.jp/q/c++%20web?mode=rss&target=title', { key: 'hatena-bookmark:search' }],
  [
    'https://b.hatena.ne.jp/q/rpg?date_range=5y&mode=rss&safe=on&sort=recent&target=tag&users=5',
    { key: 'hatena-bookmark:search' },
  ],
  [
    'https://b.hatena.ne.jp/q/Android?%3Bdate_range=5y&%3Bsafe=on&%3Bsort=popular&%3Btarget=tag&%3Busers=3&mode=rss',
    { key: 'hatena-bookmark:search' },
  ],
  ['https://b.hatena.ne.jp/q/rss?mode=rss', { key: 'hatena-bookmark:search' }],
  ['https://b.hatena.ne.jp/site/example.com?mode=rss', { key: 'hatena-bookmark:site' }],
  ['https://b.hatena.ne.jp/site/example.com/erin?mode=rss', { key: 'hatena-bookmark:site' }],
  ['https://b.hatena.ne.jp/site/example.com?mode=rss&sort=eid', { key: 'hatena-bookmark:site' }],
  ['https://b.hatena.ne.jp/carol/bookmark.rss', { key: 'hatena-bookmark:bookmarks' }],
  ['https://b.hatena.ne.jp/site/bookmark.rss', { key: 'hatena-bookmark:bookmarks' }],
  ['https://b.hatena.ne.jp/kakku22/rss', { key: 'hatena-bookmark:bookmarks' }],
  ['https://b.hatena.ne.jp/alice/bookmark.rss?tag=atom', { key: 'hatena-bookmark:user-tag' }],
  ['https://b.hatena.ne.jp/alice/rss?tag=atom', { key: 'hatena-bookmark:user-tag' }],
  [
    'https://b.hatena.ne.jp/alice/bookmark.rss?tag=%E4%BD%90%E8%97%A4%E4%BA%9C%E7%B4%80',
    { key: 'hatena-bookmark:user-tag' },
  ],
  ['http://b.hatena.ne.jp/alice/bookmark.rss?tag=example', { key: 'hatena-bookmark:user-tag' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://b.hatena.ne.jp/q/nodejs/?mode=rss&sort=hot&threshold=3',
    { key: 'hatena-bookmark:search' },
  ],
  [
    'https://b.hatena.ne.jp/site/example.com/?mode=rss&sort=eid&threshold=1',
    { key: 'hatena-bookmark:site' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://b.hatena.ne.jp/kakku22/rss', 'https://b.hatena.ne.jp/kakku22/bookmark.rss'],
  [
    'https://b.hatena.ne.jp/alice/rss?tag=atom',
    'https://b.hatena.ne.jp/alice/bookmark.rss?tag=atom',
  ],
  ['https://b.hatena.ne.jp/hotentry/all.rss', 'https://b.hatena.ne.jp/hotentry.rss'],
  ['http://b.hatena.ne.jp/hotentry/all.rss', 'http://b.hatena.ne.jp/hotentry.rss'],
  ['https://b.hatena.ne.jp/entrylist/all.rss', 'https://b.hatena.ne.jp/entrylist.rss'],
  ['http://b.hatena.ne.jp/hotentry.rss', 'http://b.hatena.ne.jp/hotentry.rss'],
  ['http://b.hatena.ne.jp/hotentry/life.rss', 'http://b.hatena.ne.jp/hotentry/life.rss'],
  [
    'http://b.hatena.ne.jp/entrylist/entertainment.rss',
    'http://b.hatena.ne.jp/entrylist/entertainment.rss',
  ],
  ['http://b.hatena.ne.jp/q/rpg?mode=rss', 'http://b.hatena.ne.jp/q/rpg?mode=rss'],
  [
    'https://b.hatena.ne.jp/q/rpg?mode=rss&page=2&target=title',
    'https://b.hatena.ne.jp/q/rpg?mode=rss&target=title',
  ],
  [
    'http://b.hatena.ne.jp/site/example.com?mode=rss',
    'http://b.hatena.ne.jp/site/example.com?mode=rss',
  ],
  [
    'http://b.hatena.ne.jp/alice/bookmark.rss?tag=example',
    'http://b.hatena.ne.jp/alice/bookmark.rss?tag=example',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://b.hatena.ne.jp/site/example.com/?mode=rss',
    'https://b.hatena.ne.jp/site/example.com?mode=rss',
  ],
]

describe('hatenaBookmark', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(hatenaBookmark, [value, expected], false)
    })

    it('should return undefined for the home page', () => {
      const value = 'https://b.hatena.ne.jp/'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the hot entries page', () => {
      const value = 'https://b.hatena.ne.jp/hotentry'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a hot entries category page', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/it'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the new entries page', () => {
      const value = 'https://b.hatena.ne.jp/entrylist'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a hot entries category', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/it/2024.rss'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search page', () => {
      const value = 'https://b.hatena.ne.jp/q/rss?target=title'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search page without a query string', () => {
      const value = 'https://b.hatena.ne.jp/q/rss'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search in a mode other than rss', () => {
      const value = 'https://b.hatena.ne.jp/q/rpg?mode=atom'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site page', () => {
      const value = 'https://b.hatena.ne.jp/site/example.com/erin?sort=eid'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site page without a query string', () => {
      const value = 'https://b.hatena.ne.jp/site/example.com'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site in a mode other than rss', () => {
      const value = 'https://b.hatena.ne.jp/site/example.com?mode=atom'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://b.hatena.ne.jp/alice/bookmark'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user root page', () => {
      const value = 'https://b.hatena.ne.jp/alice/'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the hatena.ne.jp apex', () => {
      const value = 'https://hatena.ne.jp/hotentry.rss'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site feed on another host', () => {
      const value = 'https://example.com/site/example.com?mode=rss'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a hot entries feed on another host', () => {
      const value = 'https://example.com/hotentry.rss'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a hot entries category of any word', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/sports.rss'
      const expected: FeedHint = { key: 'hatena-bookmark:hot-category' }

      expect(hatenaBookmark.getFeedHint(value)).toEqual(expected)
    })

    it('should return the hint of a new entries category of any word', () => {
      const value = 'https://b.hatena.ne.jp/entrylist/sports.rss'
      const expected: FeedHint = { key: 'hatena-bookmark:new-category' }

      expect(hatenaBookmark.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a category that is no word', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/it-2.rss'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a category in uppercase', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/IT.rss'
      const expected: FeedHint = { key: 'hatena-bookmark:hot-category' }

      expect(hatenaBookmark.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = 'https://b.hatena.ne.jp/1alice/bookmark.rss'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'https://b.hatena.ne.jp/alice.example/bookmark.rss?tag=atom'

      expect(hatenaBookmark.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(hatenaBookmark, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the hot entries feed', () => {
      const expected = 'https://b.hatena.ne.jp/hotentry.rss'

      expect(hatenaBookmark.getFeedUrl('hot')).toBe(expected)
    })

    it('should build the hot entries feed of a category', () => {
      const value = { category: 'it' }
      const expected = 'https://b.hatena.ne.jp/hotentry/it.rss'

      expect(hatenaBookmark.getFeedUrl('hot-category', { values: value })).toBe(expected)
    })

    it('should build the new entries feed', () => {
      const expected = 'https://b.hatena.ne.jp/entrylist.rss'

      expect(hatenaBookmark.getFeedUrl('new')).toBe(expected)
    })

    it('should build the new entries feed of a category', () => {
      const value = { category: 'game' }
      const expected = 'https://b.hatena.ne.jp/entrylist/game.rss'

      expect(hatenaBookmark.getFeedUrl('new-category', { values: value })).toBe(expected)
    })

    it('should build the search feed of a query with no filters', () => {
      const value = { query: 'rpg' }
      const expected = 'https://b.hatena.ne.jp/q/rpg?mode=rss'

      expect(hatenaBookmark.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the search feed with the filters of the page', () => {
      const value = {
        query: 'rpg',
        target: 'tag',
        sort: 'recent',
        users: '5',
      }
      const expected = 'https://b.hatena.ne.jp/q/rpg?mode=rss&target=tag&sort=recent&users=5'

      expect(hatenaBookmark.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the bookmarks feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://b.hatena.ne.jp/alice/bookmark.rss'

      expect(hatenaBookmark.getFeedUrl('bookmarks', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag of a user', () => {
      const value = {
        username: 'alice',
        tag: 'javascript',
      }
      const expected = 'https://b.hatena.ne.jp/alice/bookmark.rss?tag=javascript'

      expect(hatenaBookmark.getFeedUrl('user-tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a site', () => {
      const value = { site: ['example.com'] }
      const expected = 'https://b.hatena.ne.jp/site/example.com?mode=rss'

      expect(hatenaBookmark.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a site with a sort', () => {
      const value = {
        site: ['example.com'],
        sort: 'eid',
      }
      const expected = 'https://b.hatena.ne.jp/site/example.com?mode=rss&sort=eid'

      expect(hatenaBookmark.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a site with a path', () => {
      const value = { site: ['example.com', 'news'] }
      const expected = 'https://b.hatena.ne.jp/site/example.com/news?mode=rss'

      expect(hatenaBookmark.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should return undefined for a hot entries category that is no word', () => {
      const value = { category: 'it-2' }

      expect(hatenaBookmark.getFeedUrl('hot-category', { values: value })).toBeUndefined()
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = { username: '1alice' }

      expect(hatenaBookmark.getFeedUrl('bookmarks', { values: value })).toBeUndefined()
    })

    it('should return undefined for the tag feed of a username with a dot', () => {
      const value = {
        username: 'alice.example',
        tag: 'atom',
      }

      expect(hatenaBookmark.getFeedUrl('user-tag', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the search feed with its hint', () => {
      const value = {
        query: 'rpg',
        target: 'title',
      }
      const expected: FeedEntry = {
        uri: 'https://b.hatena.ne.jp/q/rpg?mode=rss&target=title',
        hint: { key: 'hatena-bookmark:search' },
      }

      expect(hatenaBookmark.getFeedEntry('search', { values: value })).toEqual(expected)
    })

    it('should return the hot entries feed under its main URL only', () => {
      const expected: FeedEntry = {
        uri: 'https://b.hatena.ne.jp/hotentry.rss',
        hint: { key: 'hatena-bookmark:hot' },
      }

      expect(hatenaBookmark.getFeedEntry('hot')).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the hot entries feed under its bare path and under the all category', () => {
      const expected: FeedSpellings = {
        uri: ['https://b.hatena.ne.jp/hotentry.rss', 'https://b.hatena.ne.jp/hotentry/all.rss'],
        hint: { key: 'hatena-bookmark:hot' },
      }

      expect(hatenaBookmark.getFeedSpellings('hot')).toEqual(expected)
    })

    it('should return the new entries feed under its bare path and under the all category', () => {
      const expected: FeedSpellings = {
        uri: ['https://b.hatena.ne.jp/entrylist.rss', 'https://b.hatena.ne.jp/entrylist/all.rss'],
        hint: { key: 'hatena-bookmark:new' },
      }

      expect(hatenaBookmark.getFeedSpellings('new')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(hatenaBookmark, [value, expected], false)
    })

    it('should keep a category feed, which is no alias of the whole list', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/life.rss'

      expect(hatenaBookmark.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a search feed already on its main URL', () => {
      const value = 'https://b.hatena.ne.jp/q/c%2B%2B%20web?mode=rss&target=title'

      expect(hatenaBookmark.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a site feed with a sort already on its main URL', () => {
      const value = 'https://b.hatena.ne.jp/site/example.com?mode=rss&sort=eid'

      expect(hatenaBookmark.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a search page', () => {
      const value = 'https://b.hatena.ne.jp/q/rss?target=title'

      expect(hatenaBookmark.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a hot entries feed on another host', () => {
      const value = 'http://example.com/hotentry/all.rss'

      expect(hatenaBookmark.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should write the main URL of a category of any word', () => {
      const value = 'http://b.hatena.ne.jp/entrylist/sports.rss'
      const expected = 'http://b.hatena.ne.jp/entrylist/sports.rss'

      expect(hatenaBookmark.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = 'http://b.hatena.ne.jp/1alice/bookmark.rss'

      expect(hatenaBookmark.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(hatenaBookmark, [value, expected], true)
      })
    })
  })
})
