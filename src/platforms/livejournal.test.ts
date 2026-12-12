import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { livejournal } from './livejournal.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.livejournal.com/data/rss', { key: 'livejournal:posts', format: 'rss' }],
  ['http://alice-b.livejournal.com/data/rss', { key: 'livejournal:posts', format: 'rss' }],
  ['https://alice.livejournal.com/data/atom', { key: 'livejournal:posts', format: 'atom' }],
  [
    'https://alice-b.livejournal.com/data/userpics',
    { key: 'livejournal:userpics', format: 'atom' },
  ],
  [
    'https://alice.livejournal.com/data/rss?tag=music',
    { key: 'livejournal:posts-tag', format: 'rss' },
  ],
  [
    'https://alice.livejournal.com/data/rss?tag=café',
    { key: 'livejournal:posts-tag', format: 'rss' },
  ],
  [
    'https://alice.livejournal.com/data/atom?tag=film',
    { key: 'livejournal:posts-tag', format: 'atom' },
  ],
  ['https://users.livejournal.com/-bob-/data/rss', { key: 'livejournal:posts', format: 'rss' }],
  ['http://users.livejournal.com/-bob-/data/rss', { key: 'livejournal:posts', format: 'rss' }],
  ['https://users.livejournal.com/-alice-/data/atom', { key: 'livejournal:posts', format: 'atom' }],
  [
    'https://users.livejournal.com/-bob-/data/userpics',
    { key: 'livejournal:userpics', format: 'atom' },
  ],
  [
    'https://users.livejournal.com/-bob-/data/rss?tag=%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D1%8B',
    { key: 'livejournal:posts-tag', format: 'rss' },
  ],
  [
    'https://users.livejournal.com/--alice/data/atom?tag=film',
    { key: 'livejournal:posts-tag', format: 'atom' },
  ],
  [
    'https://community.livejournal.com/alice/data/atom',
    { key: 'livejournal:posts', format: 'atom' },
  ],
  [
    'https://community.livejournal.com/-alice/data/rss?tag=title%3A+example',
    { key: 'livejournal:posts-tag', format: 'rss' },
  ],
  [
    'http://www.livejournal.com/users/sbisson/data/rss',
    { key: 'livejournal:posts', format: 'rss' },
  ],
  [
    'https://www.livejournal.com/users/debaday/data/atom',
    { key: 'livejournal:posts', format: 'atom' },
  ],
  ['http://www.livejournal.com/~bagira/data/rss', { key: 'livejournal:posts', format: 'rss' }],
  ['http://www.livejournal.com/~_bagira/data/rss', { key: 'livejournal:posts', format: 'rss' }],
  [
    'https://www.livejournal.com/users/sbisson/data/rss?tag=books',
    { key: 'livejournal:posts-tag', format: 'rss' },
  ],
  [
    'https://www.livejournal.com/~sbisson/data/atom?tag=books',
    { key: 'livejournal:posts-tag', format: 'atom' },
  ],
  [
    'https://www.livejournal.com/users/sbisson/data/userpics',
    { key: 'livejournal:userpics', format: 'atom' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://livejournal.com/users/sbisson/data/rss', { key: 'livejournal:posts', format: 'rss' }],
  ['https://alice.livejournal.com/data/rss/', { key: 'livejournal:posts', format: 'rss' }],
]

const feedMainUrls = [
  'https://alice.livejournal.com/data/rss',
  'https://alice.livejournal.com/data/atom',
  'https://alice.livejournal.com/data/rss?tag=music',
  'https://alice.livejournal.com/data/userpics',
  'https://users.livejournal.com/-bob-/data/rss',
  'http://users.livejournal.com/-bob-/data/rss',
  'https://sbisson.livejournal.com/data/rss',
  'https://community.livejournal.com/--doll--/data/rss',
  'https://community.livejournal.com/alice_/data/atom',
]

const feedLeftAloneUrls = [
  'https://alice.livejournal.com/tag/music',
  'https://www.livejournal.com/users/m/data/rss',
  'https://users.livejournal.com/m/data/rss',
  'https://community.livejournal.com/m/data/rss',
  'https://community.livejournal.com/www/data/rss',
  'https://example.com/data/rss',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://community.livejournal.com/-alice/data/rss?tag=title%3A+example',
    'https://community.livejournal.com/-alice/data/rss?tag=title:%20example',
  ],
  [
    'https://community.livejournal.com/vintage_ads/data/rss',
    'https://vintage-ads.livejournal.com/data/rss',
  ],
  [
    'https://community.livejournal.com/vintage_ads/data/atom',
    'https://vintage-ads.livejournal.com/data/atom',
  ],
  [
    'https://community.livejournal.com/vintage_ads/data/rss?tag=food',
    'https://vintage-ads.livejournal.com/data/rss?tag=food',
  ],
  [
    'https://community.livejournal.com/vintage_ads/data/atom?tag=food',
    'https://vintage-ads.livejournal.com/data/atom?tag=food',
  ],
  [
    'https://community.livejournal.com/vintage_ads/data/userpics',
    'https://vintage-ads.livejournal.com/data/userpics',
  ],
  ['http://community.livejournal.com/ru_lj/data/rss', 'http://ru-lj.livejournal.com/data/rss'],
  [
    'https://community.livejournal.com/ohnotheydidnt/data/rss',
    'https://ohnotheydidnt.livejournal.com/data/rss',
  ],
  ['https://users.livejournal.com/bagira/data/rss', 'https://bagira.livejournal.com/data/rss'],
  [
    'https://users.livejournal.com/sbisson/data/atom?tag=books',
    'https://sbisson.livejournal.com/data/atom?tag=books',
  ],
  [
    'https://users.livejournal.com/sbisson/data/userpics',
    'https://sbisson.livejournal.com/data/userpics',
  ],
  ['http://users.livejournal.com/ru_lj/data/rss', 'http://ru-lj.livejournal.com/data/rss'],
  ['http://www.livejournal.com/~bagira/data/rss', 'http://bagira.livejournal.com/data/rss'],
  [
    'https://www.livejournal.com/users/sbisson/data/rss',
    'https://sbisson.livejournal.com/data/rss',
  ],
  [
    'https://www.livejournal.com/~sbisson/data/atom?tag=books',
    'https://sbisson.livejournal.com/data/atom?tag=books',
  ],
  [
    'https://www.livejournal.com/users/sbisson/data/userpics',
    'https://sbisson.livejournal.com/data/userpics',
  ],
  [
    'https://www.livejournal.com/users/vintage_ads/data/rss',
    'https://vintage-ads.livejournal.com/data/rss',
  ],
  ['http://www.livejournal.com/~_bagira/data/rss', 'http://users.livejournal.com/-bagira/data/rss'],
  ['https://vintage_ads.livejournal.com/data/rss', 'https://vintage-ads.livejournal.com/data/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.livejournal.com/data/rss/', 'https://alice.livejournal.com/data/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://www.livejournal.com/users/alice/', 'journal', { scheme: 'https', journal: 'alice' }],
  [
    'https://www.livejournal.com/~alice/12345.html',
    'journal',
    { scheme: 'https', journal: 'alice' },
  ],
  [
    'https://www.livejournal.com/users/alice/tag/film%20noir',
    'tag',
    { scheme: 'https', journal: 'alice', tag: 'film noir' },
  ],
  [
    'https://www.livejournal.com/~alice/tag/film',
    'tag',
    { scheme: 'https', journal: 'alice', tag: 'film' },
  ],
  ['https://users.livejournal.com/-alice-/', 'journal', { scheme: 'https', journal: '-alice-' }],
  [
    'https://users.livejournal.com/-alice-/tag/film',
    'tag',
    { scheme: 'https', journal: '-alice-', tag: 'film' },
  ],
  [
    'http://community.livejournal.com/ru_lj/123.html',
    'journal',
    { scheme: 'http', journal: 'ru_lj' },
  ],
  [
    'https://community.livejournal.com/ru_lj/tag/news',
    'tag',
    { scheme: 'https', journal: 'ru_lj', tag: 'news' },
  ],
  ['https://alice.livejournal.com/', 'journal', { scheme: 'https', host: 'alice.livejournal.com' }],
  [
    'https://static.livejournal.com/',
    'journal',
    { scheme: 'https', host: 'static.livejournal.com' },
  ],
  [
    'http://foo-bar.livejournal.com/',
    'journal',
    { scheme: 'http', host: 'foo-bar.livejournal.com' },
  ],
  [
    'https://alice.livejournal.com/12345.html',
    'journal',
    { scheme: 'https', host: 'alice.livejournal.com' },
  ],
  [
    'https://alice.livejournal.com/tag/film',
    'tag',
    { scheme: 'https', host: 'alice.livejournal.com', tag: 'film' },
  ],
  [
    'https://www.livejournal.com/users/john%20smith/',
    'journal',
    { journal: 'john smith', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.livejournal.com/',
  'https://www.livejournal.com/users/robots.txt',
  'https://www.livejournal.com/',
  'https://www.livejournal.com/media',
  'https://m.livejournal.com/read/user/alice',
  'https://syndicated.livejournal.com/feed/',
  'https://ic.pics.livejournal.com/alice/12345/original.jpg',
  'https://livejournal.com/',
  'https://users.livejournal.com',
  'https://users.livejournal.com/',
  'https://users.livejournal.com/robots.txt',
  'https://community.livejournal.com',
  'https://example.com/users/alice/',
  'not-a-url',
  'https://www.livejournal.com/~..',
]

describe('livejournal', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(livejournal, [value, expected], false)
    })

    it('should return undefined for the journal home', () => {
      const value = 'https://alice.livejournal.com/'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page of a journal', () => {
      const value = 'https://alice.livejournal.com/tag/music'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path under /data', () => {
      const value = 'https://alice.livejournal.com/data/foaf'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a path on a journal subdomain', () => {
      const value = 'https://alice.livejournal.com/bob/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a journal page on the users host', () => {
      const value = 'https://users.livejournal.com/-bob-/'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed two segments deep on the users host', () => {
      const value = 'https://users.livejournal.com/-bob-/extra/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the mobile host', () => {
      const value = 'https://m.livejournal.com/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the syndication host', () => {
      const value = 'https://syndicated.livejournal.com/data/atom'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a dotted name on the users host', () => {
      const value = 'https://users.livejournal.com/robots.txt/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested image host', () => {
      const value = 'https://ic.pics.livejournal.com/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www', () => {
      const value = 'https://www.livejournal.com/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://livejournal.com/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a path on a users host of another site', () => {
      const value = 'https://users.example.com/bob/data/rss'

      expect(livejournal.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(livejournal, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a journal given by name on its own subdomain', () => {
      const value = {
        scheme: 'https',
        journal: 'alice_b',
      }
      const expected = 'https://alice-b.livejournal.com/data/rss'

      expect(livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a journal named on an http page on https', () => {
      const value = {
        scheme: 'http',
        journal: 'ru_lj',
      }
      const expected = 'https://ru-lj.livejournal.com/data/rss'

      expect(livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a journal named without a scheme on https', () => {
      const value = { journal: 'alice' }
      const expected = 'https://alice.livejournal.com/data/rss'

      expect(livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the users host feed of a journal named on an http page on https', () => {
      const value = {
        scheme: 'http',
        journal: '_alice_',
      }
      const expected = 'https://users.livejournal.com/-alice-/data/rss'

      expect(livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the feed of a journal named with a space', () => {
      const value = {
        scheme: 'https',
        journal: 'john smith',
      }

      const feedUrl = livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build the feed of a journal whose name starts and ends with _ on the users host', () => {
      const value = {
        scheme: 'https',
        journal: '_alice_',
      }
      const expected = 'https://users.livejournal.com/-alice-/data/rss'

      expect(livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the tag feed of a journal whose name ends with _ on the users host', () => {
      const value = {
        scheme: 'https',
        journal: 'alice_',
        tag: 'music',
      }
      const expected = 'https://users.livejournal.com/alice-/data/atom?tag=music'

      expect(livejournal.feeds.getFeedUrl('posts-tag', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS posts feed from the root of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'alice.livejournal.com',
      }
      const expected = 'https://alice.livejournal.com/data/rss'

      expect(livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed from the root of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'alice.livejournal.com',
      }
      const expected = 'https://alice.livejournal.com/data/atom'

      expect(livejournal.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the userpics feed from the root of a journal', () => {
      const value = {
        scheme: 'https',
        host: 'alice.livejournal.com',
      }
      const expected = 'https://alice.livejournal.com/data/userpics'

      expect(livejournal.feeds.getFeedUrl('userpics', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'alice.livejournal.com',
        tag: 'music',
      }
      const expected = 'https://alice.livejournal.com/data/rss?tag=music'

      expect(livejournal.feeds.getFeedUrl('posts-tag', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should keep a colon and encode a space in the tag of an Atom tag feed', () => {
      const value = {
        scheme: 'https',
        host: 'alice.livejournal.com',
        tag: 'title: example',
      }
      const expected = 'https://alice.livejournal.com/data/atom?tag=title:%20example'

      expect(livejournal.feeds.getFeedUrl('posts-tag', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should encode a non-ASCII letter in a tag', () => {
      const value = {
        scheme: 'https',
        host: 'alice.livejournal.com',
        tag: 'café',
      }
      const expected = 'https://alice.livejournal.com/data/rss?tag=caf%C3%A9'

      expect(livejournal.feeds.getFeedUrl('posts-tag', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the posts feed under the path of a journal on the users host', () => {
      const value = {
        scheme: 'https',
        host: 'users.livejournal.com',
        base: ['-alice-'],
      }
      const expected = 'https://users.livejournal.com/-alice-/data/rss'

      expect(livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the tag feed under the path of a journal on the users host', () => {
      const value = {
        scheme: 'https',
        host: 'users.livejournal.com',
        base: ['-alice-'],
        tag: 'film',
      }
      const expected = 'https://users.livejournal.com/-alice-/data/atom?tag=film'

      expect(livejournal.feeds.getFeedUrl('posts-tag', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build on the origin of a journal page with its http scheme', () => {
      const value = 'http://alice-b.livejournal.com/123456.html'
      const params = {}
      const expected = 'http://alice-b.livejournal.com/data/rss'
      const pageFeeds = livejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build on the root given for a page on the www host', () => {
      const value = 'https://www.livejournal.com/users/alice_'
      const params = {
        scheme: 'https',
        host: 'users.livejournal.com',
        base: ['alice-'],
      }
      const expected = 'https://users.livejournal.com/alice-/data/rss'
      const pageFeeds = livejournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = {
        scheme: 'https',
        host: 'alice.livejournal.com',
      }
      const feedUrl = livejournal.feeds.getFeedUrl('posts-tag', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the posts feed without a host', () => {
      const value = {}
      const feedUrl = livejournal.feeds.getFeedUrl('posts', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the userpics feed of a journal with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'alice.livejournal.com',
      }
      const expected: FeedEntry = {
        uri: 'https://alice.livejournal.com/data/userpics',
        hint: { key: 'livejournal:userpics', format: 'atom' },
      }

      expect(livejournal.feeds.getFeedEntry('userpics', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(livejournal, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(livejournal, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [livejournal])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(livejournal, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.livejournal.com/Users/alice'
      const page = livejournal.pages.readUrl(value)

      expect(page?.key).toBe('journal')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(livejournal.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(livejournal.pages.readUrl(value)).toBeUndefined()
    })
  })
})
