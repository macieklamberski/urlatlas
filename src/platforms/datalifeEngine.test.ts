import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { datalifeEngine } from './datalifeEngine.js'

// The feed URLs of a site, with the row and the values both tables read them with.
const anyHostFeedCases: Array<PageCase> = [
  ['https://example.com/rss.xml', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/engine/rss.php', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php?mod=rss', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/news/local/rss.xml',
    'category',
    { category: ['news', 'local'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/engine/rss.php?do=cat&category=news/local',
    'category',
    { categoryPath: 'news/local', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?mod=rss&do=cat&category=news/local',
    'category',
    { categoryPath: 'news/local', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/user/Anna/rss.xml',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/engine/rss.php?subaction=allnews&user=Anna',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?mod=rss&subaction=allnews&user=Anna',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/page/2/',
    'site',
    { pageNumber: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/15-spring-concert.html',
    'site',
    { file: '15-spring-concert.html', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/15-spring-concert.html',
    'site',
    { section: ['news'], file: '15-spring-concert.html', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/index.php', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/index.php?newsid=15',
    'site',
    { newsid: '15', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?do=static&page=about',
    'site',
    { do: 'static', page: 'about', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/',
    'category',
    { category: ['news'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/local/',
    'category',
    { category: ['news', 'local'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/page/2/',
    'category',
    { category: ['news'], pageNumber: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/tags/spring/',
    'category',
    { category: ['tags', 'spring'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?do=cat&category=news/local',
    'category',
    { categoryPath: 'news/local', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/user/Anna/',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/user/Anna/news/page/2/',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?subaction=userinfo&user=Anna',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?subaction=allnews&user=Anna',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/News/Page/2/',
    'category',
    { category: ['News'], pageNumber: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news',
    'category',
    { category: ['news'], scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/User/Anna', 'user', { user: 'Anna', scheme: 'https', host: 'example.com' }],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/rss.xml', 'https://example.com/'],
  ['https://example.com/engine/rss.php', 'https://example.com/'],
  ['https://example.com/index.php?mod=rss', 'https://example.com/'],
  ['https://example.com/news/local/rss.xml', 'https://example.com/news/local/'],
  [
    'https://example.com/engine/rss.php?do=cat&category=news/local',
    'https://example.com/index.php?do=cat&category=news/local',
  ],
  [
    'https://example.com/index.php?mod=rss&do=cat&category=news/local',
    'https://example.com/index.php?do=cat&category=news/local',
  ],
  ['https://example.com/user/Anna/rss.xml', 'https://example.com/user/Anna/'],
  [
    'https://example.com/engine/rss.php?subaction=allnews&user=Anna',
    'https://example.com/user/Anna/',
  ],
  [
    'https://example.com/index.php?mod=rss&subaction=allnews&user=Anna',
    'https://example.com/user/Anna/',
  ],
]

describe('datalifeEngine', () => {
  describe('getFeedHint', () => {
    it.each(anyHostFeedCases)(
      'should return undefined for %s, which names no platform',
      (value) => {
        expect(datalifeEngine.feeds.getFeedHint(value)).toBeUndefined()
      },
    )
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss.xml'

      expect(datalifeEngine.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
      }
      const expected = 'http://example.com/rss.xml'

      expect(datalifeEngine.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a site under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['content'],
      }
      const expected = 'https://example.com/content/rss.xml'

      expect(datalifeEngine.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a nested category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: ['news', 'local'],
      }
      const expected = 'https://example.com/news/local/rss.xml'

      expect(datalifeEngine.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the feed of a category a query names', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        categoryPath: 'news/local',
      }
      const expected = 'https://example.com/engine/rss.php?do=cat&category=news/local'

      expect(datalifeEngine.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        user: 'Anna',
      }
      const expected = 'https://example.com/user/Anna/rss.xml'

      expect(datalifeEngine.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a user with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        user: 'Anna',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/user/Anna/rss.xml',
        hint: { key: 'datalife-engine:user' },
      }

      expect(datalifeEngine.feeds.getFeedEntry('user', { values: value })).toEqual(expected)
    })
  })

  describe('feeds', () => {
    it.each(anyHostFeedCases)('should read %s as the %s feed on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const feed = datalifeEngine.feeds.readUrl(value, options)

      expect(feed).toEqual(expect.objectContaining({ key, values: params }))
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(datalifeEngine.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(anyHostFeedCases)('should read %s as the %s page it follows', (value, key, params) => {
      expectRead(datalifeEngine.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(feedPageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
      const options = { isAnyHost: true }

      expect(datalifeEngine.pages.getMainUrl(value, options)).toBe(expected)
    })

    it('should build the feed of a user named in windows-1251 escapes with the same escapes', () => {
      const value = 'https://example.com/user/%C0%ED%ED%E0/'
      const expected = 'https://example.com/user/%C0%ED%ED%E0/rss.xml'
      const options = { isAnyHost: true }
      const page = datalifeEngine.pages.readUrl(value, options)

      expect(datalifeEngine.feeds.getFeedUrl('user', { values: page?.values })).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          expectRead(datalifeEngine.pages, [value, key, params], true, { isAnyHost: true })
        },
      )
    })
  })
})
