import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { wpengine } from './wpengine.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.wpenginepowered.com/feed/', { key: 'wordpress:posts', format: 'rss' }],
  [
    'https://example.wpenginepowered.com/tag/news/feed/atom/',
    { key: 'wordpress:tag', format: 'atom' },
  ],
  ['https://example.wpengine.com/?feed=rss2', { key: 'wordpress:posts', format: 'rss' }],
  ['https://example.wpengine.com/comments/feed/', { key: 'wordpress:comments', format: 'rss' }],
  [
    'https://example.wpengine.com/2024/06/hello-world/feed/',
    { key: 'wordpress:post-comments', format: 'rss' },
  ],
  [
    'https://example.wpenginepowered.com/2024/06/feed/rdf/',
    { key: 'wordpress:date-archive', format: 'rdf' },
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.wpenginepowered.com/tag/news/',
    'tag',
    { tag: 'news', scheme: 'https', host: 'example.wpenginepowered.com' },
  ],
  ['https://example.wpengine.com/', 'site', { scheme: 'https', host: 'example.wpengine.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.wpengine.com/category/news/page/2/',
    'category',
    { category: ['news'], rest: ['2'], scheme: 'https', host: 'example.wpengine.com' },
  ],
  [
    'https://example.wpengine.com/2024/05/a-post/',
    'post',
    { post: ['2024', '05', 'a-post'], scheme: 'https', host: 'example.wpengine.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://wpengine.com/',
  'https://a.b.wpengine.com/',
  'https://example.wordpress.com/',
  'not-a-url',
]

describe('wpengine', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the WordPress hint of %s', (value, expected) => {
      const exactRead = wpengine.feeds.readUrl(value)

      expect(wpengine.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a plugin feed under the feed path', () => {
      const value = 'https://example.wpengine.com/feed/podcast/'

      expect(wpengine.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.wpengine.com/2024/06/hello-world/'

      expect(wpengine.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://wpengine.com/feed/'

      expect(wpengine.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a WordPress.com domain', () => {
      const value = 'https://example.wordpress.com/feed/'

      expect(wpengine.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a site of its own domain', () => {
      const value = 'https://example.com/feed/'

      expect(wpengine.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return every spelling of the Atom posts feed with the WordPress hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.wpenginepowered.com',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.wpenginepowered.com/feed/atom/',
          'https://example.wpenginepowered.com/?feed=atom',
        ],
        hint: {
          key: 'wordpress:posts',
          format: 'atom',
        },
      }

      expect(wpengine.feeds.getFeedSpellings('posts', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.wpengine.com/2024/06/hello-world/'
      const expected = 'https://example.wpengine.com/feed/'
      const pageFeeds = wpengine.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should rewrite an alias spelling of the posts feed to its main URL', () => {
      const value = 'https://example.wpenginepowered.com/?feed=rss2'
      const expected = 'https://example.wpenginepowered.com/feed/'

      expect(getMainFeedUrl(value, [wpengine])).toBe(expected)
    })

    it('should rewrite an alias spelling of a tag feed on the legacy domain', () => {
      const value = 'https://example.wpengine.com/tag/news/?feed=atom'
      const expected = 'https://example.wpengine.com/tag/news/feed/atom/'

      expect(getMainFeedUrl(value, [wpengine])).toBe(expected)
    })

    it('should keep the main spelling of the posts feed', () => {
      const value = 'https://example.wpengine.com/feed/'

      expect(getMainFeedUrl(value, [wpengine])).toBe(value)
    })

    it('should return undefined for an alias spelling on a WordPress.com domain', () => {
      const value = 'https://example.wordpress.com/?feed=rss2'

      expect(getMainFeedUrl(value, [wpengine])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = wpengine.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(wpengine.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = wpengine.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
