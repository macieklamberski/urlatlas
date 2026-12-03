import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { ucoz } from './ucoz.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.ucoz.ru/news/rss', { key: 'ucoz:news' }],
  ['https://example.ucoz.co.uk/news/rss', { key: 'ucoz:news' }],
  ['https://example.ucoz.ua/publ/rss', { key: 'ucoz:publ' }],
  ['https://example.ucoz.org/load/rss', { key: 'ucoz:load' }],
  ['https://example.ucoz.net/photo/rss', { key: 'ucoz:photo' }],
  ['https://example.ucoz.com.br/blog/rss', { key: 'ucoz:blog' }],
  ['https://example.ucoz.de/dir/rss', { key: 'ucoz:dir' }],
  ['https://example.ucoz.es/board/rss', { key: 'ucoz:board' }],
  ['https://example.ucoz.club/stuff/rss', { key: 'ucoz:stuff' }],
  ['https://example.ucoz.site/forum/rss', { key: 'ucoz:forum' }],
  ['https://example.ucoz.kz/forum/0-0-0-37', { key: 'ucoz:forum' }],
  ['https://example.ucoz.ru/forum/12-0-0-37', { key: 'ucoz:forum-section' }],
  ['http://example.ucoz.net/forum/12-0-0-37', { key: 'ucoz:forum-section' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://example.ucoz.ru/news/rss/', { key: 'ucoz:news' }],
  ['https://example.ucoz.ua/publ/rss/', { key: 'ucoz:publ' }],
  ['http://example.ucoz.ru/load/rss/', { key: 'ucoz:load' }],
  ['https://example.ucoz.org/photo/rss/', { key: 'ucoz:photo' }],
  ['https://example.ucoz.com.br/blog/rss/', { key: 'ucoz:blog' }],
  ['https://example.ucoz.de/dir/rss/', { key: 'ucoz:dir' }],
  ['https://example.ucoz.es/board/rss/', { key: 'ucoz:board' }],
  ['https://example.ucoz.club/stuff/rss/', { key: 'ucoz:stuff' }],
  ['https://example.ucoz.site/forum/rss/', { key: 'ucoz:forum' }],
]

const feedBuiltCases: Array<
  ['blog' | 'board' | 'dir' | 'load' | 'photo' | 'publ' | 'stuff', string]
> = [
  ['blog', 'https://example.ucoz.ru/blog/rss'],
  ['board', 'https://example.ucoz.ru/board/rss'],
  ['dir', 'https://example.ucoz.ru/dir/rss'],
  ['load', 'https://example.ucoz.ru/load/rss'],
  ['photo', 'https://example.ucoz.ru/photo/rss'],
  ['publ', 'https://example.ucoz.ru/publ/rss'],
  ['stuff', 'https://example.ucoz.ru/stuff/rss'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.ucoz.ru/publ/',
    'site',
    { site: 'example', domain: 'ucoz.ru', scheme: 'https' },
  ],
  [
    'https://example.ucoz.ru/Load/',
    'site',
    { site: 'example', domain: 'ucoz.ru', scheme: 'https' },
  ],
  [
    'https://example.ucoz.ru/forum/',
    'site',
    { site: 'example', domain: 'ucoz.ru', scheme: 'https' },
  ],
  [
    'https://example.ucoz.ru/news/',
    'site',
    { site: 'example', domain: 'ucoz.ru', scheme: 'https' },
  ],
  ['https://example.ucoz.ua/', 'site', { site: 'example', domain: 'ucoz.ua', scheme: 'https' }],
  ['https://example.ucoz.club/', 'site', { site: 'example', domain: 'ucoz.club', scheme: 'https' }],
  ['https://example.ucoz.site/', 'site', { site: 'example', domain: 'ucoz.site', scheme: 'https' }],
  ['http://example.ucoz.pl/', 'site', { site: 'example', domain: 'ucoz.pl', scheme: 'http' }],
  ['http://example.ucoz.co.uk/', 'site', { site: 'example', domain: 'ucoz.co.uk', scheme: 'http' }],
  ['https://ucoz.ru/', 'platform', { domain: 'ucoz.ru', scheme: 'https' }],
  [
    'https://example.ucoz.kz/forum/0-0-0-37',
    'site',
    { site: 'example', domain: 'ucoz.kz', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.ucoz.ru/', 'platform', { domain: 'ucoz.ru', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://forum.example.ucoz.ru/',
  'https://example.com/',
  'https://www.example.com/',
  'https://example.org/',
  'http://example.com/news/',
  'https://example.com/forum/108-107-1',
  'not-a-url',
]

const rootPageCases: Array<PageCase> = [
  ['https://example.ucoz.ru/publ/', 'publ', { scheme: 'https', host: 'example.ucoz.ru' }],
  ['https://example.ucoz.ru/forum/', 'forum', { scheme: 'https', host: 'example.ucoz.ru' }],
  ['https://forum.example.ucoz.ru/', 'home', { scheme: 'https', host: 'forum.example.ucoz.ru' }],
  ['https://example.ucoz.ru/news/', 'news', { scheme: 'https', host: 'example.ucoz.ru' }],
  ['https://example.ucoz.ua/', 'home', { scheme: 'https', host: 'example.ucoz.ua' }],
  ['https://example.ucoz.club/', 'home', { scheme: 'https', host: 'example.ucoz.club' }],
  ['https://example.ucoz.site/', 'home', { scheme: 'https', host: 'example.ucoz.site' }],
  ['http://example.ucoz.pl/', 'home', { scheme: 'http', host: 'example.ucoz.pl' }],
  ['http://example.ucoz.co.uk/', 'home', { scheme: 'http', host: 'example.ucoz.co.uk' }],
  ['https://www.ucoz.ru/', 'platform', { scheme: 'https', domain: 'www.ucoz.ru' }],
  ['https://ucoz.ru/', 'platform', { scheme: 'https', domain: 'ucoz.ru' }],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://www.example.com/', 'home', { scheme: 'https', host: 'www.example.com' }],
  ['https://example.org/', 'home', { scheme: 'https', host: 'example.org' }],
  ['http://example.com/news/', 'news', { scheme: 'http', host: 'example.com' }],
  [
    'https://example.com/forum/108-107-1',
    'forum-section',
    { sectionId: '108', topic: '107-1', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.ucoz.kz/forum/0-0-0-37', 'forum', { scheme: 'https', host: 'example.ucoz.kz' }],
  ['http://www.example.ucoz.ru/news/rss', 'news', { scheme: 'http', host: 'www.example.ucoz.ru' }],
]

const edgeRootPageCases: Array<PageCase> = [
  ['https://example.ucoz.ru/Load/', 'load', { scheme: 'https', host: 'example.ucoz.ru' }],
]

describe('ucoz', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = ucoz.feeds.readUrl(value)

      expect(ucoz.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a module page', () => {
      const value = 'https://example.ucoz.ru/news/'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path of an unknown module', () => {
      const value = 'https://example.ucoz.ru/gb/rss'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum path with a topic number', () => {
      const value = 'https://example.ucoz.ru/forum/12-3-0-37'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum path ending in another number', () => {
      const value = 'https://example.ucoz.ru/forum/12-0-0-38'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the uCoz apex', () => {
      const value = 'https://ucoz.ru/news/rss'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host of uCoz', () => {
      const value = 'https://www.ucoz.ru/news/rss'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://forum.example.ucoz.ru/news/rss'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a free domain', () => {
      const value = 'https://example.at.ua/publ/rss'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/news/rss'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum section id that is not a number', () => {
      const value = 'https://example.ucoz.ru/forum/general-0-0-37'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum section id with a leading zero', () => {
      const value = 'https://example.ucoz.ru/forum/012-0-0-37'

      expect(ucoz.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(ucoz.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the news feed without a page', () => {
      const value = {}

      expect(ucoz.feeds.getFeedUrl('news', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the news feed of the site of a page', () => {
      const value = 'https://example.ucoz.ru/blog/'
      const expected = 'https://example.ucoz.ru/news/rss'
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it.each(feedBuiltCases)('should build the %s feed of the site of a page', (key, expected) => {
      const value = 'https://example.ucoz.ru/'
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl(key)

      expect(feedUrl).toBe(expected)
    })

    it('should build the forum feed of the site of a page', () => {
      const value = 'https://example.ucoz.ru/forum/'
      const expected = 'https://example.ucoz.ru/forum/rss'
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('forum')

      expect(feedUrl).toBe(expected)
    })

    it('should return the forum feed under its name and as section 0', () => {
      const value = 'https://example.ucoz.ru/forum/'
      const expected: FeedSpellings = {
        uri: ['https://example.ucoz.ru/forum/rss', 'https://example.ucoz.ru/forum/0-0-0-37'],
        hint: { key: 'ucoz:forum' },
      }
      const forum = ucoz.feeds.forSite(value)?.getFeedSpellings('forum')

      expect(forum).toEqual(expected)
    })

    it('should build the feed of a forum section', () => {
      const value = 'https://example.ucoz.ru/forum/12-345-1'
      const params = { sectionId: '12' }
      const expected = 'https://example.ucoz.ru/forum/12-0-0-37'
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('forum-section', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the forum section feed without a section', () => {
      const value = 'https://example.ucoz.ru/forum/'
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('forum-section')

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a forum section id that is not a number', () => {
      const value = 'https://example.ucoz.ru/forum/'
      const params = { sectionId: 'general' }
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('forum-section', { values: params })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for section 0, which is the forum index', () => {
      const value = 'https://example.ucoz.ru/forum/'
      const params = { sectionId: '0' }
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('forum-section', { values: params })

      expect(feedUrl).toBeUndefined()
    })

    it('should return the articles feed with its hint', () => {
      const value = 'https://example.ucoz.ru/publ/'
      const expected: FeedEntry = {
        uri: 'https://example.ucoz.ru/publ/rss',
        hint: { key: 'ucoz:publ' },
      }
      const articles = ucoz.feeds.forSite(value)?.getFeedEntry('publ')

      expect(articles).toEqual(expected)
    })

    it('should keep the http scheme of a page', () => {
      const value = 'http://example.ucoz.ru/'
      const expected = 'http://example.ucoz.ru/load/rss'
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('load')

      expect(feedUrl).toBe(expected)
    })

    it('should build the news feed of a site on its own domain', () => {
      const value = 'http://example.com/'
      const expected = 'http://example.com/news/rss'
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the forum section feed of a site on a free domain', () => {
      const value = 'https://example.at.ua/forum/12'
      const params = { sectionId: '12' }
      const expected = 'https://example.at.ua/forum/12-0-0-37'
      const feedUrl = ucoz.feeds.forSite(value)?.getFeedUrl('forum-section', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(ucoz.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write the forum feed as section 0 as its main URL', () => {
      const value = 'https://example.ucoz.kz/forum/0-0-0-37'
      const expected = 'https://example.ucoz.kz/forum/rss'

      expect(getMainFeedUrl(value, [ucoz])).toBe(expected)
    })

    it('should keep a forum feed already on its main URL', () => {
      const value = 'https://example.ucoz.site/forum/rss'

      expect(getMainFeedUrl(value, [ucoz])).toBe(value)
    })

    it('should keep a forum section feed, which is no alias of the forum feed', () => {
      const value = 'https://example.ucoz.ru/forum/12-0-0-37'

      expect(getMainFeedUrl(value, [ucoz])).toBe(value)
    })

    it('should keep a module feed over http', () => {
      const value = 'http://example.ucoz.ru/load/rss'

      expect(getMainFeedUrl(value, [ucoz])).toBe(value)
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/news/rss'

      expect(getMainFeedUrl(value, [ucoz])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = ucoz.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(ucoz.pages.readUrl(value)).toBeUndefined()
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = ucoz.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Forum/108-107-1'
      const options = { isAnyHost: true }
      const page = ucoz.pages.readUrl(value, options)

      expect(page?.key).toBe('forum-section')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = ucoz.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })

      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = ucoz.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
