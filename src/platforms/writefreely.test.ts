import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { writefreely } from './writefreely.js'

const feedValues: Array<string> = [
  'https://example.com/feed/',
  'https://example.com/alice/feed/',
  'https://example.com/read/feed/',
  'https://example.com/alice/tag:travel/feed/',
  'https://example.com/tag:travel/feed/',
]

const rootPageCases: Array<PageCase> = [
  ['https://example.org/alice/', 'blog', { blog: 'alice', scheme: 'https', host: 'example.org' }],
  ['https://example.org/a-post', 'post', { slug: 'a-post', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/alice/a-post',
    'blog',
    { blog: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/alice/page/2',
    'blog',
    { blog: 'alice', page: '2', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/page/', 'blog', { blog: 'page', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/alice/tag:coolify',
    'tag',
    { blog: 'alice', tag: 'coolify', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/tag:coolify',
    'tag',
    { tag: 'coolify', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/page/2', 'blog', { page: '2', scheme: 'https', host: 'example.org' }],
  ['https://example.org/lang:en', 'blog', { lang: 'en', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/archive/post',
    'blog',
    { blog: 'archive', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/', 'home', { scheme: 'https', host: 'example.org' }],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.org/TAG:coolify',
    'tag',
    { tag: 'coolify', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/archive/', 'blog', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/Archive', 'blog', { scheme: 'https', host: 'example.org' }],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.org/css/write.css', 'stylesheet', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/css/write.css?v=12',
    'stylesheet',
    { scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/blogs/css/write.css',
    'stylesheet',
    { scheme: 'https', host: 'example.org', base: ['blogs'] },
  ],
]

const feedPageCases: Array<PageCase> = [
  ['https://example.com/feed/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/read/feed/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/alice/feed/',
    'blog',
    {
      blog: 'alice',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/tag:music/feed/',
    'tag',
    {
      tag: 'music',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/alice/tag:music/feed/',
    'tag',
    {
      blog: 'alice',
      tag: 'music',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/alice/feed',
    'blog',
    {
      blog: 'alice',
      host: 'example.com',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/feed/', 'https://example.com/'],
  ['https://example.com/read/feed/', 'https://example.com/'],
  ['https://example.com/alice/feed/', 'https://example.com/alice/'],
  ['https://example.com/tag:music/feed/', 'https://example.com/tag:music'],
  ['https://example.com/alice/tag:music/feed/', 'https://example.com/alice/tag:music'],
  ['https://example.com/alice/feed', 'https://example.com/alice/'],
]

describe('writefreely', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(writefreely.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a blog on a multi-user instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        blog: 'alice',
      }
      const expected = 'https://example.com/alice/feed/'

      expect(writefreely.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of the one blog at the root of a single-user instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/'

      expect(writefreely.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the blog feed under a base', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['write'],
        blog: 'alice',
      }
      const expected = 'http://example.org/write/alice/feed/'

      expect(writefreely.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        blog: 'alice',
        tag: 'travel',
      }
      const expected = 'https://example.com/alice/tag:travel/feed/'

      expect(writefreely.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag at the root of a single-user instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'travel',
      }
      const expected = 'https://example.com/tag:travel/feed/'

      expect(writefreely.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the reader feed of an instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/read/feed/'

      expect(writefreely.feeds.getFeedUrl('reader', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a tag of a blog with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        blog: 'alice',
        tag: 'travel',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/alice/tag:travel/feed/',
        hint: { key: 'writefreely:tag' },
      }

      expect(writefreely.feeds.getFeedEntry('tag', { values: value })).toEqual(expected)
    })

    it('should return the feed of the one blog at the root with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/',
        hint: { key: 'writefreely:blog' },
      }

      expect(writefreely.feeds.getFeedEntry('blog', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the feed of a blog at the origin of a page', () => {
      const value = 'https://example.com/alice/my-post'
      const params = { blog: 'alice' }
      const expected = 'https://example.com/alice/feed/'
      const pageFeeds = writefreely.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the feed of the one blog at the origin of a page', () => {
      const value = 'https://example.com/my-post'
      const expected = 'https://example.com/feed/'
      const pageFeeds = writefreely.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the feed of a tag at the origin of a page', () => {
      const value = 'https://example.com/alice/tag:travel'
      const params = {
        blog: 'alice',
        tag: 'travel',
      }
      const expected = 'https://example.com/alice/tag:travel/feed/'
      const pageFeeds = writefreely.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/read'
      const expected = 'http://example.org/read/feed/'
      const pageFeeds = writefreely.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('reader')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a blog feed over http', () => {
      const value = 'http://example.com/alice/feed/'

      expect(getMainFeedUrl(value, [writefreely])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(writefreely.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expect(writefreely.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(writefreely.pages, [value, key, params], false, { base: [] })
      },
    )

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(writefreely.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should read the root of a blog as its root variant', () => {
      const value = 'https://example.org/alice/'
      const options = { isAnyHost: true }
      const page = writefreely.pages.readUrl(value, options)

      expect(page?.row.variant).toBe('root')
    })

    it('should read a single segment without a trailing slash as a post that names no blog', () => {
      const value = 'https://example.org/alice'
      const options = { isAnyHost: true }
      const page = writefreely.pages.readUrl(value, options)

      expect(page?.key).toBe('post')
    })

    it('should read a post of a blog as no root variant', () => {
      const value = 'https://example.org/alice/a-post'
      const options = { isAnyHost: true }
      const page = writefreely.pages.readUrl(value, options)

      expect(page?.row.variant).toBeUndefined()
    })

    it('should read another stylesheet as a blog', () => {
      const value = 'https://example.org/css/other.css'
      const options = { isAnyHost: true }
      const page = writefreely.pages.readUrl(value, options)

      expect(page?.key).toBe('blog')
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/alice/Page/2'
      const options = { isAnyHost: true }
      const page = writefreely.pages.readUrl(value, options)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          expectRead(writefreely.pages, [value, key, params], true, { base: [] })
        },
      )
    })
  })
})
