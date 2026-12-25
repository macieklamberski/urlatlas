import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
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
  [
    'https://example.com/?do=feedback',
    'site',
    { do: 'feedback', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/?newsid=15',
    'site',
    { newsid: '15', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?year=2024&month=05',
    'site',
    { year: '2024', month: '05', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?cstart=2',
    'site',
    { cstart: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/?do=cat&category=news',
    'category',
    { categoryPath: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?do=cat&category=news&cstart=2',
    'category',
    { categoryPath: 'news', cstart: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/?subaction=userinfo&user=Anna',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/user/Anna+Kern/',
    'user',
    { user: 'Anna Kern', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/user/Anna%2BKern/',
    'user',
    { user: 'Anna+Kern', scheme: 'https', host: 'example.com' },
  ],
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
    'site',
    { tag: 'spring', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/tags/spring/page/2/',
    'site',
    { tag: 'spring', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/2024/05/',
    'site',
    { year: '2024', month: '05', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/2024/05/17/',
    'site',
    { year: '2024', month: '05', day: '17', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/2024/',
    'category',
    { category: ['2024'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/2024/page/2/',
    'category',
    { category: ['2024'], pageNumber: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/movies/2024/',
    'category',
    { category: ['movies', '2024'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/xfsearch/genre/drama/',
    'site',
    { filter: ['genre', 'drama'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/xfsearch/drama/',
    'site',
    { filter: ['drama'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/xfsearch/genre/drama/page/2/',
    'site',
    { filter: ['genre', 'drama', 'page', '2'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/2024/05/17/slug.html',
    'site',
    { section: ['2024', '05', '17'], file: 'slug.html', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/lastnews/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/lastnews/page/2/', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/page/2/rss.xml',
    'site',
    { pageNumber: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/page/2/rss.xml',
    'category',
    { category: ['news'], pageNumber: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/news/page/about/',
    'category',
    { category: ['news', 'page', 'about'], scheme: 'https', host: 'example.com' },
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
  ['https://example.com/tags/spring/rss.xml', 'https://example.com/tags/spring/'],
  ['https://example.com/2024/05/rss.xml', 'https://example.com/2024/05/'],
  ['https://example.com/2024/rss.xml', 'https://example.com/2024/'],
  ['https://example.com/2024/page/2/rss.xml', 'https://example.com/2024/page/2/'],
  ['https://example.com/2024/05/17/rss.xml', 'https://example.com/2024/05/17/'],
  ['https://example.com/xfsearch/genre/drama/rss.xml', 'https://example.com/xfsearch/genre/drama/'],
  ['https://example.com/lastnews/rss.xml', 'https://example.com/lastnews/'],
  ['https://example.com/page/2/rss.xml', 'https://example.com/page/2/'],
  ['https://example.com/news/page/2/rss.xml', 'https://example.com/news/page/2/'],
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
    'https://example.com/index.php?subaction=userinfo&user=Anna',
  ],
  [
    'https://example.com/index.php?mod=rss&subaction=allnews&user=Anna',
    'https://example.com/index.php?subaction=userinfo&user=Anna',
  ],
]

const queryPageUrls: Array<string> = [
  'https://example.com/index.php?do=tags&tag=spring',
  'https://example.com/?do=tags&tag=spring',
  'https://example.com/index.php?do=search&subaction=search&story=concert',
  'https://example.com/?do=search&subaction=search&story=concert',
  'https://example.com/index.php?do=xfsearch&xfname=genre&xf=drama',
  'https://example.com/index.php?year=2024&month=05&day=17',
]

const refusedPageValues: Array<string> = [
  'https://example.com/sitemap.xml',
  'https://example.com/engine/rss.php?do=lastnews',
  'https://example.com/index.php?mod=rss&do=lastnews',
]

const pageBuildCases: Array<['site' | 'category' | 'user', UrlValues, string]> = [
  ['site', { host: 'example.com' }, 'https://example.com/'],
  ['site', { host: 'example.com', base: ['content'] }, 'https://example.com/content/'],
  [
    'site',
    { host: 'example.com', section: ['news'], file: '15-spring-concert.html' },
    'https://example.com/news/15-spring-concert.html',
  ],
  ['user', { host: 'example.com', user: 'Anna' }, 'https://example.com/user/Anna/'],
  [
    'user',
    { host: 'example.com', base: ['content'], user: 'Anna' },
    'https://example.com/content/user/Anna/',
  ],
  ['category', { host: 'example.com', category: ['news'] }, 'https://example.com/news/'],
  [
    'category',
    { host: 'example.com', base: ['content'], category: ['news'] },
    'https://example.com/content/news/',
  ],
]

const folderPageCases: Array<PageCase> = [
  [
    'https://example.com/content/',
    'site',
    { base: ['content'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/content/news/',
    'category',
    { base: ['content'], category: ['news'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/content/user/Anna/',
    'user',
    { base: ['content'], user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/content/user/Anna/rss.xml',
    'user',
    { base: ['content'], user: 'Anna', scheme: 'https', host: 'example.com' },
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

  describe('getFeedSpellings', () => {
    it('should list the scripts of both versions for a category a query names', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        categoryPath: 'news',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/engine/rss.php?do=cat&category=news',
          'https://example.com/index.php?mod=rss&do=cat&category=news',
        ],
        hint: { key: 'datalife-engine:category' },
      }

      expect(datalifeEngine.feeds.getFeedSpellings('category', { values: value })).toEqual(expected)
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

    it.each(pageBuildCases)('should build the %s page of %j as %s', (key, values, expected) => {
      expect(datalifeEngine.pages.buildUrl(key, values)).toBe(expected)
    })

    it.each(folderPageCases)('should read %s as the %s page in a folder', (value, key, params) => {
      const options = {
        isAnyHost: true,
        base: '/content',
      }

      expectRead(datalifeEngine.pages, [value, key, params], false, options)
    })

    it.each(feedPageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
      const options = { isAnyHost: true }

      expect(datalifeEngine.pages.getMainUrl(value, options)).toBe(expected)
    })

    it.each(queryPageUrls)('should keep every parameter of %s in its main URL', (value) => {
      const options = { isAnyHost: true }

      expect(datalifeEngine.pages.getMainUrl(value, options)).toBe(value)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(datalifeEngine.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should build the feed of the site for a tag page', () => {
      const value = 'https://example.com/tags/spring/'
      const expected = 'https://example.com/rss.xml'
      const options = { isAnyHost: true }
      const page = datalifeEngine.pages.readUrl(value, options)

      expect(datalifeEngine.feeds.getFeedUrl('site', { values: page?.values })).toBe(expected)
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
