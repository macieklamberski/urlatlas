import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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
  ['http://habr.com/rss/articles/', 'http://habr.com/rss/articles/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.habr.com/en/rss/users/bob/posts/',
    'https://habr.com/rss/users/bob/publications/articles/',
  ],
  ['https://www.habr.com/ru/rss/articles/', 'https://habr.com/rss/articles/'],
]

const builtFeedUrls = [
  'https://habr.com/rss/articles/top/weekly/',
  'https://habr.com/rss/news/top/weekly/',
]

describe('habr', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(habr, [value, expected], false)
    })

    it('should return undefined for a subscription feed of a reader', () => {
      const value = 'https://habr.com/ru/rss/feed/0123456789abcdef0123456789abcdef/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the articles feed under a prefix that is no language', () => {
      const value = 'https://habr.com/xx/rss/articles/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed under a prefix that is no language', () => {
      const value = 'https://habr.com/xx/rss/users/alice/posts/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed under a prefix that is no language', () => {
      const value = 'https://habr.com/xx/rss/tag/haskell/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the article id', () => {
      const value = 'https://habr.com/ru/rss/publications/top/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the article id in the page spelling', () => {
      const value = 'https://habr.com/ru/rss/post/top/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search feed without its target type', () => {
      const value = 'https://habr.com/ru/rss/search/?q=example'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a hub page', () => {
      const value = 'https://habr.com/ru/hubs/python/articles/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://habr.com/en/users/alice/posts/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a company page', () => {
      const value = 'https://habr.com/ru/companies/example/articles/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another subdomain', () => {
      const value = 'https://m.habr.com/ru/rss/articles/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/en/rss/users/alice/posts/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an articles feed with its path in another letter case', () => {
      const value = 'https://habr.com/RU/RSS/Articles/'

      expect(habr.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(habr, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(builtFeedUrls)('should build %s back from its values', (value) => {
      const feed = habr.readUrl(value)
      const built = feed && habr.getFeedUrl(feed.key, { values: feed.values })

      expect(built).toBe(value)
    })

    it('should build the articles feed without a language', () => {
      const expected = 'https://habr.com/rss/articles/'

      expect(habr.getFeedUrl('articles')).toBe(expected)
    })

    it('should build the articles feed without the language given', () => {
      const value = { language: 'en' }
      const expected = 'https://habr.com/rss/articles/'

      expect(habr.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the news feed without a language', () => {
      const expected = 'https://habr.com/rss/news/'

      expect(habr.getFeedUrl('news')).toBe(expected)
    })

    it('should build the posts feed of a hub', () => {
      const value = { hub: 'javascript' }
      const expected = 'https://habr.com/rss/hubs/javascript/posts/'

      expect(habr.getFeedUrl('hub-posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a flow', () => {
      const value = { flow: 'example' }
      const expected = 'https://habr.com/rss/flows/example/articles/'

      expect(habr.getFeedUrl('flow', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'emacs' }
      const expected = 'https://habr.com/rss/tag/emacs/'

      expect(habr.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a search', () => {
      const value = { query: 'example' }
      const expected = 'https://habr.com/rss/search/?q=example&target_type=posts'

      expect(habr.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the comments feed of an article', () => {
      const value = { post: '123456' }
      const expected = 'https://habr.com/rss/publications/123456/'

      expect(habr.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should return undefined for the comments feed of a word in place of the article id', () => {
      const value = { post: 'top' }

      expect(habr.getFeedUrl('comments', { values: value })).toBeUndefined()
    })

    it('should build the feed of a hub', () => {
      const value = { hub: 'python' }
      const expected = 'https://habr.com/rss/hubs/python/articles/'

      expect(habr.getFeedUrl('hub', { values: value })).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://habr.com/rss/users/alice/publications/articles/'

      expect(habr.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the feed of a company', () => {
      const value = { company: 'acme' }
      const expected = 'https://habr.com/rss/companies/acme/articles/'

      expect(habr.getFeedUrl('company', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the hub feed with its hint', () => {
      const value = { hub: 'python' }
      const expected: FeedEntry = {
        uri: 'https://habr.com/rss/hubs/python/articles/',
        hint: { key: 'habr:hub' },
      }

      expect(habr.getFeedEntry('hub', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(habr, [value, expected], false)
    })

    it('should return undefined for a word in place of the article id', () => {
      const value = 'https://habr.com/ru/rss/post/top/'

      expect(habr.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should keep a top articles feed, which is no alias of the articles feed', () => {
      const value = 'https://habr.com/rss/articles/top/'

      expect(habr.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a hub posts feed, which is no alias of the hub feed', () => {
      const value = 'https://habr.com/rss/hubs/javascript/posts/'

      expect(habr.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a user feed under a prefix that is no language', () => {
      const value = 'https://habr.com/xx/rss/users/alice/posts/'

      expect(habr.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(habr, [value, expected], true)
      })
    })
  })
})
