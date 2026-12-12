import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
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
  ['https://b.hatena.ne.jp/alice/bookmark.rss?tag=atom', { key: 'hatena-bookmark:user-tag' }],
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
  ['https://b.hatena.ne.jp/hotentry/all.rss', 'https://b.hatena.ne.jp/hotentry.rss'],
  ['http://b.hatena.ne.jp/hotentry/all.rss', 'https://b.hatena.ne.jp/hotentry.rss'],
  ['https://b.hatena.ne.jp/entrylist/all.rss', 'https://b.hatena.ne.jp/entrylist.rss'],
  ['http://b.hatena.ne.jp/hotentry.rss', 'https://b.hatena.ne.jp/hotentry.rss'],
  ['http://b.hatena.ne.jp/hotentry/life.rss', 'https://b.hatena.ne.jp/hotentry/life.rss'],
  [
    'http://b.hatena.ne.jp/entrylist/entertainment.rss',
    'https://b.hatena.ne.jp/entrylist/entertainment.rss',
  ],
  ['http://b.hatena.ne.jp/q/rpg?mode=rss', 'https://b.hatena.ne.jp/q/rpg?mode=rss'],
  [
    'https://b.hatena.ne.jp/q/rpg?mode=rss&page=2&target=title',
    'https://b.hatena.ne.jp/q/rpg?mode=rss&target=title',
  ],
  [
    'http://b.hatena.ne.jp/site/example.com?mode=rss',
    'https://b.hatena.ne.jp/site/example.com?mode=rss',
  ],
  [
    'http://b.hatena.ne.jp/alice/bookmark.rss?tag=example',
    'https://b.hatena.ne.jp/alice/bookmark.rss?tag=example',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://b.hatena.ne.jp/site/example.com/?mode=rss',
    'https://b.hatena.ne.jp/site/example.com?mode=rss',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://b.hatena.ne.jp/hotentry', 'hotentry', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  ['https://b.hatena.ne.jp/hotentry/all', 'hotentry', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  [
    'https://b.hatena.ne.jp/entrylist/social',
    'entrylist',
    { category: 'social', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/q/%E7%8C%AB?target=text&sort=popular&page=2',
    'search',
    { query: ['猫'], target: 'text', sort: 'popular', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/q/rpg?date_range=5y&safe=on&users=5',
    'search',
    {
      query: ['rpg'],
      date_range: '5y',
      safe: 'on',
      users: '5',
      scheme: 'https',
      host: 'b.hatena.ne.jp',
    },
  ],
  [
    'https://b.hatena.ne.jp/q/rss/atom',
    'search',
    { query: ['rss', 'atom'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/search/tag?q=rpg&page=2',
    'search',
    { q: 'rpg', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/search/text?q=rpg&sort=recent',
    'search',
    { target: 'text', q: 'rpg', sort: 'recent', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/search/title?q=rpg',
    'search',
    { target: 'title', q: 'rpg', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/search/all?q=rpg',
    'user',
    { username: 'search', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/site/example.com/blog?sort=count',
    'site',
    { site: ['example.com', 'blog'], sort: 'count', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/site',
    'user',
    { username: 'site', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/alice.rss?tag=atom',
    'user',
    { username: 'alice', tag: 'atom', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/alice/bookmark?tag=atom',
    'user',
    { username: 'alice', tag: 'atom', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/hotentry/it/2024',
    'user',
    { username: 'hotentry', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  ['https://b.hatena.ne.jp/1alice', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  ['https://b.hatena.ne.jp/', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  [
    'https://b.hatena.ne.jp/site/example.com/caf%C3%A9',
    'site',
    { site: ['example.com', 'café'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/site/example.com/news%2Fweekly',
    'site',
    { site: ['example.com', 'news/weekly'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/bob-dev_jp',
    'user',
    { username: 'bob-dev_jp', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/ALice',
    'user',
    { username: 'ALice', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/ab',
    'user',
    { username: 'ab', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/abcdefghijklmnopqrstuvwxyzabcdefghijklmn',
    'user',
    {
      username: 'abcdefghijklmnopqrstuvwxyzabcdefghijklmn',
      scheme: 'https',
      host: 'b.hatena.ne.jp',
    },
  ],
  [
    'https://b.hatena.ne.jp/abc-',
    'user',
    { username: 'abc-', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  ['https://b.hatena.ne.jp/favicon.ico', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  ['https://b.hatena.ne.jp/-/my/config', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://b.hatena.ne.jp/hotentry/it/',
    'hotentry',
    { category: 'it', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  ['https://b.hatena.ne.jp/entrylist/', 'entrylist', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  ['https://b.hatena.ne.jp/q/', 'home', { scheme: 'https', host: 'b.hatena.ne.jp' }],
  [
    'https://b.hatena.ne.jp/site/example.com/',
    'site',
    { site: ['example.com'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Q/rss',
    'search',
    { query: ['rss'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Site/example.com',
    'site',
    { site: ['example.com'], scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Hotentry/it',
    'hotentry',
    { category: 'it', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Hotentry/IT',
    'hotentry',
    { category: 'IT', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/Hotentry/nope',
    'hotentry',
    { category: 'nope', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
  [
    'https://b.hatena.ne.jp/alice.RSS',
    'user',
    { username: 'alice', scheme: 'https', host: 'b.hatena.ne.jp' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://hatena.ne.jp/alice',
  'https://f.hatena.ne.jp/alice',
  'https://example.com/hotentry/it',
  'https://b.hatena.ne.jp.example.com/alice',
  'not-a-url',
]

describe('hatenaBookmark', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(hatenaBookmark, [value, expected], false)
    })

    it('should return undefined for the home page', () => {
      const value = 'https://b.hatena.ne.jp/'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the hot entries page', () => {
      const value = 'https://b.hatena.ne.jp/hotentry'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a hot entries category page', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/it'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the new entries page', () => {
      const value = 'https://b.hatena.ne.jp/entrylist'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a hot entries category', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/it/2024.rss'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search page', () => {
      const value = 'https://b.hatena.ne.jp/q/rss?target=title'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search page without a query string', () => {
      const value = 'https://b.hatena.ne.jp/q/rss'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search in a mode other than rss', () => {
      const value = 'https://b.hatena.ne.jp/q/rpg?mode=atom'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site page', () => {
      const value = 'https://b.hatena.ne.jp/site/example.com/erin?sort=eid'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site page without a query string', () => {
      const value = 'https://b.hatena.ne.jp/site/example.com'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site in a mode other than rss', () => {
      const value = 'https://b.hatena.ne.jp/site/example.com?mode=atom'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://b.hatena.ne.jp/alice/bookmark'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user root page', () => {
      const value = 'https://b.hatena.ne.jp/alice/'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the hatena.ne.jp apex', () => {
      const value = 'https://hatena.ne.jp/hotentry.rss'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site feed on another host', () => {
      const value = 'https://example.com/site/example.com?mode=rss'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a hot entries feed on another host', () => {
      const value = 'https://example.com/hotentry.rss'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a hot entries category of any word', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/sports.rss'
      const expected: FeedHint = { key: 'hatena-bookmark:hot-category' }

      expect(hatenaBookmark.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the hint of a new entries category of any word', () => {
      const value = 'https://b.hatena.ne.jp/entrylist/sports.rss'
      const expected: FeedHint = { key: 'hatena-bookmark:new-category' }

      expect(hatenaBookmark.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a category that is no word', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/it-2.rss'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a category in uppercase', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/IT.rss'
      const expected: FeedHint = { key: 'hatena-bookmark:hot-category' }

      expect(hatenaBookmark.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = 'https://b.hatena.ne.jp/1alice/bookmark.rss'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'https://b.hatena.ne.jp/alice.example/bookmark.rss?tag=atom'

      expect(hatenaBookmark.feeds.getFeedHint(value)).toBeUndefined()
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

      expect(hatenaBookmark.feeds.getFeedUrl('hot')).toBe(expected)
    })

    it('should build the hot entries feed of a category', () => {
      const value = { category: 'it' }
      const expected = 'https://b.hatena.ne.jp/hotentry/it.rss'

      expect(hatenaBookmark.feeds.getFeedUrl('hot-category', { values: value })).toBe(expected)
    })

    it.each(hatenaBookmark.values.category)(
      'should build the hot entries feed of the listed category %s',
      (category) => {
        const value = { category }

        expect(hatenaBookmark.feeds.getFeedUrl('hot-category', { values: value })).toBeDefined()
      },
    )

    it('should return undefined for the hot category feed without a category', () => {
      const value = {}

      expect(hatenaBookmark.feeds.getFeedUrl('hot-category', { values: value })).toBeUndefined()
    })

    it('should build the new entries feed', () => {
      const expected = 'https://b.hatena.ne.jp/entrylist.rss'

      expect(hatenaBookmark.feeds.getFeedUrl('new')).toBe(expected)
    })

    it('should build the new entries feed of a category', () => {
      const value = { category: 'game' }
      const expected = 'https://b.hatena.ne.jp/entrylist/game.rss'

      expect(hatenaBookmark.feeds.getFeedUrl('new-category', { values: value })).toBe(expected)
    })

    it('should return undefined for the new category feed without a category', () => {
      const value = {}

      expect(hatenaBookmark.feeds.getFeedUrl('new-category', { values: value })).toBeUndefined()
    })

    it('should build the search feed of a query with no filters', () => {
      const value = { query: 'rpg' }
      const expected = 'https://b.hatena.ne.jp/q/rpg?mode=rss'

      expect(hatenaBookmark.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the search feed with the filters of the page', () => {
      const value = {
        query: 'rpg',
        target: 'tag',
        sort: 'recent',
        users: '5',
      }
      const expected = 'https://b.hatena.ne.jp/q/rpg?mode=rss&target=tag&sort=recent&users=5'

      expect(hatenaBookmark.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should encode a space and a plus sign in a search query', () => {
      const value = {
        query: 'c++ web',
        target: 'title',
      }
      const expected = 'https://b.hatena.ne.jp/q/c%2B%2B%20web?mode=rss&target=title'

      expect(hatenaBookmark.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should write a colon in a search query as is', () => {
      const value = { query: 'Re:Zero' }
      const expected = 'https://b.hatena.ne.jp/q/Re:Zero?mode=rss'

      expect(hatenaBookmark.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should write an at sign in a search query as is', () => {
      const value = { query: '@nifty' }
      const expected = 'https://b.hatena.ne.jp/q/@nifty?mode=rss'

      expect(hatenaBookmark.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII search query', () => {
      const value = { query: 'セキュリティ' }
      const expected =
        'https://b.hatena.ne.jp/q/%E3%82%BB%E3%82%AD%E3%83%A5%E3%83%AA%E3%83%86%E3%82%A3?mode=rss'

      expect(hatenaBookmark.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should return undefined for the search feed without a query', () => {
      const value = { target: 'title' }

      expect(hatenaBookmark.feeds.getFeedUrl('search', { values: value })).toBeUndefined()
    })

    it('should build the bookmarks feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://b.hatena.ne.jp/alice/bookmark.rss'

      expect(hatenaBookmark.feeds.getFeedUrl('bookmarks', { values: value })).toBe(expected)
    })

    it('should return undefined for the bookmarks feed without a username', () => {
      const value = {}

      expect(hatenaBookmark.feeds.getFeedUrl('bookmarks', { values: value })).toBeUndefined()
    })

    it('should build the feed of a tag of a user', () => {
      const value = {
        username: 'alice',
        tag: 'javascript',
      }
      const expected = 'https://b.hatena.ne.jp/alice/bookmark.rss?tag=javascript'

      expect(hatenaBookmark.feeds.getFeedUrl('user-tag', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII tag', () => {
      const value = {
        username: 'alice',
        tag: '佐藤',
      }
      const expected = 'https://b.hatena.ne.jp/alice/bookmark.rss?tag=%E4%BD%90%E8%97%A4'

      expect(hatenaBookmark.feeds.getFeedUrl('user-tag', { values: value })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = { username: 'alice' }

      expect(hatenaBookmark.feeds.getFeedUrl('user-tag', { values: value })).toBeUndefined()
    })

    it('should build the feed of a site', () => {
      const value = { site: ['example.com'] }
      const expected = 'https://b.hatena.ne.jp/site/example.com?mode=rss'

      expect(hatenaBookmark.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a site with a sort', () => {
      const value = {
        site: ['example.com'],
        sort: 'eid',
      }
      const expected = 'https://b.hatena.ne.jp/site/example.com?mode=rss&sort=eid'

      expect(hatenaBookmark.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a site with a path', () => {
      const value = { site: ['example.com', 'news'] }
      const expected = 'https://b.hatena.ne.jp/site/example.com/news?mode=rss'

      expect(hatenaBookmark.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should encode a slash inside a site path segment', () => {
      const value = { site: ['example.com', 'news/weekly'] }
      const expected = 'https://b.hatena.ne.jp/site/example.com/news%2Fweekly?mode=rss'

      expect(hatenaBookmark.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should return undefined for the site feed without a site', () => {
      const value = { sort: 'eid' }

      expect(hatenaBookmark.feeds.getFeedUrl('site', { values: value })).toBeUndefined()
    })

    it('should return undefined for a hot entries category that is no word', () => {
      const value = { category: 'it-2' }

      expect(hatenaBookmark.feeds.getFeedUrl('hot-category', { values: value })).toBeUndefined()
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = { username: '1alice' }

      expect(hatenaBookmark.feeds.getFeedUrl('bookmarks', { values: value })).toBeUndefined()
    })

    it('should return undefined for the tag feed of a username with a dot', () => {
      const value = {
        username: 'alice.example',
        tag: 'atom',
      }

      expect(hatenaBookmark.feeds.getFeedUrl('user-tag', { values: value })).toBeUndefined()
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

      expect(hatenaBookmark.feeds.getFeedEntry('search', { values: value })).toEqual(expected)
    })

    it('should return the hot entries feed under its main URL only', () => {
      const expected: FeedEntry = {
        uri: 'https://b.hatena.ne.jp/hotentry.rss',
        hint: { key: 'hatena-bookmark:hot' },
      }

      expect(hatenaBookmark.feeds.getFeedEntry('hot')).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the hot entries feed under its bare path and under the all category', () => {
      const expected: FeedSpellings = {
        uri: ['https://b.hatena.ne.jp/hotentry.rss', 'https://b.hatena.ne.jp/hotentry/all.rss'],
        hint: { key: 'hatena-bookmark:hot' },
      }

      expect(hatenaBookmark.feeds.getFeedSpellings('hot')).toEqual(expected)
    })

    it('should return the new entries feed under its bare path and under the all category', () => {
      const expected: FeedSpellings = {
        uri: ['https://b.hatena.ne.jp/entrylist.rss', 'https://b.hatena.ne.jp/entrylist/all.rss'],
        hint: { key: 'hatena-bookmark:new' },
      }

      expect(hatenaBookmark.feeds.getFeedSpellings('new')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(hatenaBookmark, [value, expected], false)
    })

    it('should keep the hot entries feed already on its main URL', () => {
      const value = 'https://b.hatena.ne.jp/hotentry.rss'

      expect(getMainFeedUrl(value, [hatenaBookmark])).toBe(value)
    })

    it('should keep a category feed, which is no alias of the whole list', () => {
      const value = 'https://b.hatena.ne.jp/hotentry/life.rss'

      expect(getMainFeedUrl(value, [hatenaBookmark])).toBe(value)
    })

    it('should keep a search feed already on its main URL', () => {
      const value = 'https://b.hatena.ne.jp/q/c%2B%2B%20web?mode=rss&target=title'

      expect(getMainFeedUrl(value, [hatenaBookmark])).toBe(value)
    })

    it('should keep a site feed with a sort already on its main URL', () => {
      const value = 'https://b.hatena.ne.jp/site/example.com?mode=rss&sort=eid'

      expect(getMainFeedUrl(value, [hatenaBookmark])).toBe(value)
    })

    it('should return undefined for a search page', () => {
      const value = 'https://b.hatena.ne.jp/q/rss?target=title'

      expect(getMainFeedUrl(value, [hatenaBookmark])).toBeUndefined()
    })

    it('should return undefined for a hot entries feed on another host', () => {
      const value = 'http://example.com/hotentry/all.rss'

      expect(getMainFeedUrl(value, [hatenaBookmark])).toBeUndefined()
    })

    it('should write the main URL of a category of any word', () => {
      const value = 'http://b.hatena.ne.jp/entrylist/sports.rss'
      const expected = 'https://b.hatena.ne.jp/entrylist/sports.rss'

      expect(getMainFeedUrl(value, [hatenaBookmark])).toBe(expected)
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = 'http://b.hatena.ne.jp/1alice/bookmark.rss'

      expect(getMainFeedUrl(value, [hatenaBookmark])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(hatenaBookmark, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://b.hatena.ne.jp/Entrylist'
      const page = hatenaBookmark.pages.readUrl(value)

      expect(page?.key).toBe('entrylist')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(hatenaBookmark.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(hatenaBookmark.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(hatenaBookmark.pages, [value, key, params], true)
      })
    })
  })
})
