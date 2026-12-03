import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { habr } from './habr.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://habr.com/rss/articles/', { key: 'habr:articles' }],
  ['https://habr.com/ru/rss/articles/', { key: 'habr:articles' }],
  ['https://habr.com/de/rss/articles/', { key: 'habr:articles' }],
  ['http://habr.com/ru/rss/articles/', { key: 'habr:articles' }],
  ['https://habr.com/ru/rss/articles/top/', { key: 'habr:articles' }],
  ['https://habr.com/ru/rss/articles/top/weekly/', { key: 'habr:articles' }],
  ['http://habr.com/ru/rss/articles/top/weekly/', { key: 'habr:articles' }],
  ['https://habr.com/ru/rss/news/', { key: 'habr:news' }],
  ['https://habr.com/en/rss/news/?fl=en', { key: 'habr:news' }],
  ['https://habr.com/ru/rss/news/top/weekly/', { key: 'habr:news' }],
  ['http://habr.com/ru/rss/news/top/weekly/', { key: 'habr:news' }],
  ['https://habr.com/en/rss/hubs/javascript/posts/', { key: 'habr:hub-posts' }],
  ['https://habr.com/ru/rss/flows/example/articles/', { key: 'habr:flow' }],
  ['https://habr.com/ru/rss/tag/haskell/', { key: 'habr:tag' }],
  ['https://habr.com/rss/tag/emacs/', { key: 'habr:tag' }],
  ['http://habr.com/rss/tag/emacs/', { key: 'habr:tag' }],
  ['https://habr.com/ru/rss/search/?q=example&target_type=posts', { key: 'habr:search' }],
  [
    'https://habr.com/ru/rss/search/?order=date&q=%5BJabber%5D&target_type=posts',
    { key: 'habr:search' },
  ],
  ['https://habr.com/en/rss/publications/12345/', { key: 'habr:comments' }],
  ['http://habr.com/en/rss/publications/12345/', { key: 'habr:comments' }],
  ['https://habr.com/ru/rss/post/123456/', { key: 'habr:comments' }],
  ['https://habr.com/ru/rss/post/123456/?fl=ru', { key: 'habr:comments' }],
  [
    'https://habr.com/ru/rss/feed/0123456789abcdef0123456789abcdef/?types%5B%5D=post',
    { key: 'habr:subscriptions' },
  ],
  ['https://habr.com/rss/hubs/python/articles/', { key: 'habr:hub' }],
  ['https://habr.com/ru/rss/hubs/python/articles/', { key: 'habr:hub' }],
  ['https://habr.com/ru/rss/hubs/python/articles/?fl=ru', { key: 'habr:hub' }],
  ['https://habr.com/ru/rss/hubs/python/articles/all/', { key: 'habr:hub' }],
  ['https://habr.com/ru/rss/hub/example/', { key: 'habr:hub' }],
  ['https://habr.com/ru/rss/users/bob/publications/articles/', { key: 'habr:user' }],
  ['https://habr.com/en/rss/users/alice/articles/?fl=en', { key: 'habr:user' }],
  ['https://habr.com/en/rss/users/alice/posts/', { key: 'habr:user' }],
  ['https://habr.com/ru/rss/users/carol/publications/posts/', { key: 'habr:user' }],
  ['http://habr.com/en/rss/users/bob/posts/', { key: 'habr:user' }],
  ['https://habr.com/en/rss/companies/acme/articles/', { key: 'habr:company' }],
  ['https://habr.com/ru/rss/companies/example/articles/?fl=ru', { key: 'habr:company' }],
  ['https://habr.com/ru/rss/companies/example/articles/all/', { key: 'habr:company' }],
  ['https://habr.com/ru/rss/company/example/blog/', { key: 'habr:company' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://habr.com/en/rss/hubs/javascript/posts', { key: 'habr:hub-posts' }],
  ['https://habr.com/ru/rss/flows/example/articles', { key: 'habr:flow' }],
  ['http://habr.com/ru/rss/flows/example/articles', { key: 'habr:flow' }],
  ['https://habr.com/en/rss/hub/controllers', { key: 'habr:hub' }],
  ['https://www.habr.com/en/rss/users/bob/posts/', { key: 'habr:user' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://habr.com/ru/rss/articles/', 'https://habr.com/rss/articles/'],
  ['https://habr.com/en/rss/news/', 'https://habr.com/rss/news/'],
  ['https://habr.com/ru/rss/tag/haskell/', 'https://habr.com/rss/tag/haskell/'],
  ['https://habr.com/ru/rss/post/123456/', 'https://habr.com/rss/publications/123456/'],
  ['https://habr.com/ru/rss/post/123456/?fl=ru', 'https://habr.com/rss/publications/123456/?fl=ru'],
  [
    'https://habr.com/ru/rss/hubs/python/articles/all/',
    'https://habr.com/rss/hubs/python/articles/',
  ],
  ['https://habr.com/ru/rss/hub/example/', 'https://habr.com/rss/hubs/example/articles/'],
  [
    'https://habr.com/en/rss/users/alice/articles/?fl=en',
    'https://habr.com/rss/users/alice/publications/articles/?fl=en',
  ],
  [
    'https://habr.com/en/rss/users/alice/posts/',
    'https://habr.com/rss/users/alice/publications/articles/',
  ],
  [
    'https://habr.com/ru/rss/users/carol/publications/posts/',
    'https://habr.com/rss/users/carol/publications/articles/',
  ],
  [
    'https://habr.com/ru/rss/companies/example/articles/all/',
    'https://habr.com/rss/companies/example/articles/',
  ],
  [
    'https://habr.com/ru/rss/company/example/blog/',
    'https://habr.com/rss/companies/example/articles/',
  ],
  ['http://habr.com/rss/articles/', 'https://habr.com/rss/articles/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.habr.com/en/rss/users/bob/posts/',
    'https://habr.com/rss/users/bob/publications/articles/',
  ],
  ['https://www.habr.com/ru/rss/articles/', 'https://habr.com/rss/articles/'],
]

const pageCases: Array<PageCase> = [
  ['https://habr.com/ru/hubs/javascript/', 'hub', { language: 'ru', hub: 'javascript' }],
  ['https://habr.com/ru/hub/python/', 'hub', { language: 'ru', hub: 'python' }],
  ['https://habr.com/hubs/python/', 'hub', { hub: 'python' }],
  ['https://habr.com/en/users/alice/posts/', 'user', { language: 'en', username: 'alice' }],
  ['https://habr.com/users/alice/', 'user', { username: 'alice' }],
  ['https://habr.com/ru/articles/123456/', 'article', { language: 'ru', post: '123456' }],
  ['https://habr.com/news/123456/', 'article', { post: '123456' }],
  [
    'https://habr.com/ru/companies/example/articles/123456/',
    'article',
    { language: 'ru', company: 'example', post: '123456' },
  ],
  [
    'https://habr.com/company/example/blog/123456/',
    'article',
    { company: 'example', post: '123456' },
  ],
  [
    'https://habr.com/ru/companies/example/articles/',
    'company',
    { language: 'ru', company: 'example' },
  ],
  [
    'https://habr.com/ru/company/example/blog/draft/',
    'company',
    { language: 'ru', company: 'example' },
  ],
  ['https://habr.com/ru/companies/hub/articles/', 'company', { language: 'ru', company: 'hub' }],
  ['https://habr.com/ru/flows/example/articles/', 'flow', { language: 'ru', flow: 'example' }],
  ['https://habr.com/en/articles/', 'home', { language: 'en' }],
  ['https://habr.com/de/hubs/javascript/', 'hub', { language: 'de', hub: 'javascript' }],
  ['https://habr.com/xx/hubs/javascript/', 'home', {}],
  ['https://habr.com/', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://habr.com/ru/Hubs/javascript/', 'hub', { language: 'ru', hub: 'javascript' }],
  ['https://www.habr.com/ru/users/alice/', 'user', { language: 'ru', username: 'alice' }],
]

const refusedPageValues: Array<string> = ['https://example.com/ru/users/alice/', 'not-a-url']

describe('habr', () => {
  describe('hosts', () => {
    it('should list habr.com with and without www', () => {
      const expected = { exact: ['habr.com', 'www.habr.com'] }

      expect(habr.hosts).toEqual(expected)
    })
  })

  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = habr.feeds.readUrl(value)

      expect(habr.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the articles feed under a prefix that is no language', () => {
      const value = 'https://habr.com/xx/rss/articles/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed under a prefix that is no language', () => {
      const value = 'https://habr.com/xx/rss/users/alice/posts/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed under a prefix that is no language', () => {
      const value = 'https://habr.com/xx/rss/tag/haskell/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the article id', () => {
      const value = 'https://habr.com/ru/rss/publications/top/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the article id in the page spelling', () => {
      const value = 'https://habr.com/ru/rss/post/top/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search feed without its target type', () => {
      const value = 'https://habr.com/ru/rss/search/?q=example'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a hub page', () => {
      const value = 'https://habr.com/ru/hubs/python/articles/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://habr.com/en/users/alice/posts/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a company page', () => {
      const value = 'https://habr.com/ru/companies/example/articles/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another subdomain', () => {
      const value = 'https://m.habr.com/ru/rss/articles/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/en/rss/users/alice/posts/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an articles feed with its path in another letter case', () => {
      const value = 'https://habr.com/RU/RSS/Articles/'

      expect(habr.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(habr.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the articles feed without a language', () => {
      const expected = 'https://habr.com/rss/articles/'

      expect(habr.feeds.getFeedUrl('articles')).toBe(expected)
    })

    it('should build the articles feed without the language given', () => {
      const value = { language: 'en' }
      const expected = 'https://habr.com/rss/articles/'

      expect(habr.feeds.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the news feed without a language', () => {
      const expected = 'https://habr.com/rss/news/'

      expect(habr.feeds.getFeedUrl('news')).toBe(expected)
    })

    it('should build the posts feed of a hub', () => {
      const value = { hub: 'javascript' }
      const expected = 'https://habr.com/rss/hubs/javascript/posts/'

      expect(habr.feeds.getFeedUrl('hub-posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a flow', () => {
      const value = { flow: 'example' }
      const expected = 'https://habr.com/rss/flows/example/articles/'

      expect(habr.feeds.getFeedUrl('flow', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'emacs' }
      const expected = 'https://habr.com/rss/tag/emacs/'

      expect(habr.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a search', () => {
      const value = { query: 'example' }
      const expected = 'https://habr.com/rss/search/?q=example&target_type=posts'

      expect(habr.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the comments feed of an article', () => {
      const value = { post: '123456' }
      const expected = 'https://habr.com/rss/publications/123456/'

      expect(habr.feeds.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should return undefined for the comments feed of a word in place of the article id', () => {
      const value = { post: 'top' }

      expect(habr.feeds.getFeedUrl('comments', { values: value })).toBeUndefined()
    })

    it('should build the feed of a hub', () => {
      const value = { hub: 'python' }
      const expected = 'https://habr.com/rss/hubs/python/articles/'

      expect(habr.feeds.getFeedUrl('hub', { values: value })).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://habr.com/rss/users/alice/publications/articles/'

      expect(habr.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the feed of a company', () => {
      const value = { company: 'acme' }
      const expected = 'https://habr.com/rss/companies/acme/articles/'

      expect(habr.feeds.getFeedUrl('company', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the hub feed with its hint', () => {
      const value = { hub: 'python' }
      const expected: FeedEntry = {
        uri: 'https://habr.com/rss/hubs/python/articles/',
        hint: { key: 'habr:hub' },
      }

      expect(habr.feeds.getFeedEntry('hub', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = habr.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [habr])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a user feed already on its main URL', () => {
      const value = 'https://habr.com/rss/users/bob/publications/articles/'

      expect(getMainFeedUrl(value, [habr])).toBe(value)
    })

    it('should return undefined for a word in place of the article id', () => {
      const value = 'https://habr.com/ru/rss/post/top/'

      expect(getMainFeedUrl(value, [habr])).toBeUndefined()
    })

    it('should keep a top articles feed, which is no alias of the articles feed', () => {
      const value = 'https://habr.com/rss/articles/top/'

      expect(getMainFeedUrl(value, [habr])).toBe(value)
    })

    it('should keep a hub posts feed, which is no alias of the hub feed', () => {
      const value = 'https://habr.com/rss/hubs/javascript/posts/'

      expect(getMainFeedUrl(value, [habr])).toBe(value)
    })

    it('should keep a tag feed already on its main URL', () => {
      const value = 'https://habr.com/rss/tag/emacs/'

      expect(getMainFeedUrl(value, [habr])).toBe(value)
    })

    it('should return undefined for a user feed under a prefix that is no language', () => {
      const value = 'https://habr.com/xx/rss/users/alice/posts/'

      expect(getMainFeedUrl(value, [habr])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [habr])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = habr.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(habr.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word', () => {
      const value = 'https://habr.com/ru/Hubs/javascript/'
      const page = habr.pages.readUrl(value)

      expect(page?.key).toBe('hub')
      expect(page?.isLenientMatch).toBe(true)
      expect(page?.values).toEqual({ language: 'ru', hub: 'javascript' })
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = habr.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should read a numbered generic picture as a placeholder', () => {
      const value = 'https://assets.habr.com/habr-web/release_2.350.0/client/img/avatars/082.png'
      const expected = 'placeholder'
      const key = habr.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })
  })
})
