import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { overblog } from './overblog.js'

const feedClaimCases = [
  'http://alice.over-blog.com/rss',
  'https://alice.over-blog.ch/rss',
  'https://alice.over-blog.co.uk/rss',
  'https://alice.overblog.com/rss',
  'http://imam.almahdi.over-blog.com/rss',
  'http://eaum.services.overblog.com/rss',
  'http://mythologie.grecque.over-blog.fr/rss',
  'http://tuto-informatique.seb30.overblog.com/rss',
  'http://passionbio.over-blog.com/rss-articles.xml',
  'http://polyborus.over-blog.com/rss-articles.xml',
]

const feedAliasUrlCases: Array<FeedMainUrlCase> = [
  ['http://passionbio.over-blog.com/rss-articles.xml', 'http://passionbio.over-blog.com/rss'],
  ['https://polyborus.over-blog.com/rss-articles.xml', 'https://polyborus.over-blog.com/rss'],
]

const feedMainUrlCases = ['https://example.com/rss']

const pageCases: Array<PageCase> = [
  ['https://alice.over-blog.com/', 'blog', { host: 'alice.over-blog.com', scheme: 'https' }],
  [
    'https://alice.overblog.com/2024/01/post',
    'blog',
    { host: 'alice.overblog.com', scheme: 'https' },
  ],
  ['https://alice.over.blog/', 'blog', { host: 'alice.over.blog', scheme: 'https' }],
  ['http://alice.over-blog.fr/', 'blog', { host: 'alice.over-blog.fr', scheme: 'http' }],
  ['https://alice.over-blog.co.uk/', 'blog', { host: 'alice.over-blog.co.uk', scheme: 'https' }],
  [
    'http://imam.almahdi.over-blog.com/',
    'blog',
    { host: 'imam.almahdi.over-blog.com', scheme: 'http' },
  ],
  [
    'http://www.manuelnhuf801.over.blog/',
    'blog',
    { host: 'www.manuelnhuf801.over.blog', scheme: 'http' },
  ],
  [
    'http://www.imam-almahdi.over-blog.com/',
    'blog',
    { host: 'www.imam-almahdi.over-blog.com', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://over-blog.com/',
  'https://www.over-blog.com/',
  'https://over-blog.example.com/',
  'https://example.com/',
  'not-a-url',
]

const feedMainUrls = [
  'https://alice.over-blog.com/rss',
  'http://alice.over-blog.fr/rss',
  'https://alice.over.blog/rss',
]

const dottedTenantMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://imam.almahdi.over-blog.com/rss', 'http://imam-almahdi.over-blog.com/rss'],
  ['http://imam.almahdi.overblog.com/rss', 'http://imam-almahdi.overblog.com/rss'],
  [
    'http://mes.loisirs.creatifs.over-blog.com/rss',
    'http://mes-loisirs-creatifs.over-blog.com/rss',
  ],
  ['http://mes.loisirs.creatifs.overblog.com/rss', 'http://mes-loisirs-creatifs.overblog.com/rss'],
  ['http://eaum.services.over-blog.com/rss', 'http://eaum-services.over-blog.com/rss'],
  ['http://eaum.services.overblog.com/rss', 'http://eaum-services.overblog.com/rss'],
  [
    'http://tuto-informatique.seb30.over-blog.com/rss',
    'http://tuto-informatique-seb30.over-blog.com/rss',
  ],
  [
    'http://tuto-informatique.seb30.overblog.com/rss',
    'http://tuto-informatique-seb30.overblog.com/rss',
  ],
  ['http://mythologie.grecque.over-blog.fr/rss', 'http://mythologie-grecque.over-blog.fr/rss'],
  ['http://www.imam.almahdi.over-blog.com/rss', 'http://imam-almahdi.over-blog.com/rss'],
]

describe('overblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the posts hint of %s', (value) => {
      expectFeedHint(overblog, [value, { key: 'overblog:posts' }], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.over-blog.com/2014/02/example-post.html'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the feed', () => {
      const value = 'https://alice.over-blog.com/rss/articles'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://over-blog.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex of over.blog', () => {
      const value = 'https://over.blog/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.over-blog.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host of over.blog', () => {
      const value = 'https://www.over.blog/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another domain under a brand label', () => {
      const value = 'https://alice.over-blog.example.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(overblog.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the feed of a dotted tenant with hyphens for dots', () => {
      const value = 'http://imam.almahdi.over-blog.com/2019/01/post.html'
      const expected = 'http://imam-almahdi.over-blog.com/rss'
      const feedUrl = overblog.feeds.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should build the posts feed of the blog of a page', () => {
      const value = 'https://alice.over-blog.com/2014/02/example-post.html'
      const expected = 'https://alice.over-blog.com/rss'
      const feedUrl = overblog.feeds.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of a page', () => {
      const value = 'http://alice.over-blog.fr/'
      const expected = 'http://alice.over-blog.fr/rss'
      const feedUrl = overblog.feeds.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should return the posts feed with its hint', () => {
      const value = 'https://alice.over.blog/'
      const expected: FeedEntry = {
        uri: 'https://alice.over.blog/rss',
        hint: { key: 'overblog:posts' },
      }
      const posts = overblog.feeds.forSite(value)?.getFeedEntry('posts')

      expect(posts).toEqual(expected)
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(overblog.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(overblog, [value, value], false)
    })

    it.each(feedAliasUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(overblog, [value, expected], false)
    })

    it.each(feedMainUrlCases)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [overblog])).toBeUndefined()
    })

    it.each(dottedTenantMainUrlCases)(
      'should write %s with hyphens for dots',
      (value, expected) => {
        expectMainFeedUrl(overblog, [value, expected], false)
      },
    )

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.alice.over-blog.fr/rss'
      const expected = 'http://alice.over-blog.fr/rss'

      expect(getMainFeedUrl(value, [overblog])).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(overblog.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(overblog.pages.readUrl(value)).toBeUndefined()
    })
  })
})
