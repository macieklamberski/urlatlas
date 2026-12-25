import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { estranky } from './estranky.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.estranky.cz/rss/articles/data.xml', { key: 'estranky:posts' }],
  ['https://example.estranky.cz/rss/articles/photos.xml', { key: 'estranky:posts' }],
  ['https://example.estranky.sk/rss/articles/comments.xml', { key: 'estranky:posts' }],
  ['https://example.estranky.sk/rss/en/articles/data.xml', { key: 'estranky:posts' }],
  ['https://example.estranky.cz/rss/photos/data.xml', { key: 'estranky:photos' }],
  ['https://example.estranky.cz/rss/en/photos/data.xml', { key: 'estranky:photos' }],
  ['https://example.estranky.sk/rss/comments/data.xml', { key: 'estranky:comments' }],
  ['https://example.estranky.sk/rss/en/comments/data.xml', { key: 'estranky:comments' }],
  ['http://example.estranky.cz/rss/slices/l/homepage/data.xml', { key: 'estranky:homepage-slice' }],
  [
    'https://example.estranky.cz/rss/en/slices/l/homepage/data.xml',
    { key: 'estranky:homepage-slice' },
  ],
  ['https://example.estranky.cz/rss/slices/l/photos/data.xml', { key: 'estranky:photos-slice' }],
  ['https://example.estranky.cz/rss/en/slices/l/photos/data.xml', { key: 'estranky:photos-slice' }],
  ['https://example.estranky.cz/rss/section/12/data.xml', { key: 'estranky:section' }],
  ['http://example.estranky.cz/rss/en/section/13/data.xml', { key: 'estranky:section' }],
  ['https://example.estranky.cz/rss/slices/a/604/data.xml', { key: 'estranky:article-slice' }],
  ['https://example.estranky.sk/rss/en/slices/a/604/data.xml', { key: 'estranky:article-slice' }],
  ['https://example.estranky.sk/rss/slices/s/118/data.xml', { key: 'estranky:section-slice' }],
  ['https://example.estranky.cz/rss/en/slices/s/14/data.xml', { key: 'estranky:section-slice' }],
  ['http://example.estranky.sk/rss/slices/d/9/data.xml', { key: 'estranky:photo-folder-slice' }],
  [
    'https://example.estranky.cz/rss/de/slices/d/14/data.xml',
    { key: 'estranky:photo-folder-slice' },
  ],
]

const siteFeedCases: Array<
  ['posts' | 'photos' | 'comments' | 'homepage-slice' | 'photos-slice', string]
> = [
  ['posts', 'https://example.estranky.cz/rss/articles/data.xml'],
  ['photos', 'https://example.estranky.cz/rss/photos/data.xml'],
  ['comments', 'https://example.estranky.cz/rss/comments/data.xml'],
  ['homepage-slice', 'https://example.estranky.cz/rss/slices/l/homepage/data.xml'],
  ['photos-slice', 'https://example.estranky.cz/rss/slices/l/photos/data.xml'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.estranky.cz/rss/articles/photos.xml',
    'https://example.estranky.cz/rss/articles/data.xml',
  ],
  [
    'http://example.estranky.sk/rss/articles/comments.xml',
    'http://example.estranky.sk/rss/articles/data.xml',
  ],
]

describe('estranky', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(estranky, [value, expected], false)
    })

    it('should return undefined for a feed under a code that names no language', () => {
      const value = 'https://example.estranky.cz/rss/xx/articles/data.xml'

      expect(estranky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file name outside the posts feed', () => {
      const value = 'https://example.estranky.cz/rss/photos/photos.xml'

      expect(estranky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slice of an unknown kind', () => {
      const value = 'https://example.estranky.cz/rss/slices/x/604/data.xml'

      expect(estranky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page', () => {
      const value = 'https://example.estranky.cz/fotoalbum/'

      expect(estranky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.estranky.cz/rss/articles/data.xml'

      expect(estranky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://estranky.sk/rss/slices/l/homepage/data.xml'

      expect(estranky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.estranky.cz/rss/articles/data.xml'

      expect(estranky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://www.example.com/rss/articles/data.xml'

      expect(estranky.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(siteFeedCases)('should build the %s feed of a site', (key, expected) => {
      const value = {
        scheme: 'https',
        host: 'example.estranky.cz',
      }

      expect(estranky.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it('should keep the http scheme and the host of a custom domain', () => {
      const value = {
        scheme: 'http',
        host: 'www.example.com',
      }
      const expected = 'http://www.example.com/rss/articles/data.xml'

      expect(estranky.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed over https without a scheme', () => {
      const value = { host: 'example.estranky.cz' }
      const expected = 'https://example.estranky.cz/rss/articles/data.xml'

      expect(estranky.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.estranky.cz',
        section: '12',
      }
      const expected = 'https://example.estranky.cz/rss/section/12/data.xml'

      expect(estranky.getFeedUrl('section', { values: value })).toBe(expected)
    })

    it('should build the Web Slice of an article', () => {
      const value = {
        scheme: 'https',
        host: 'example.estranky.cz',
        article: '604',
      }
      const expected = 'https://example.estranky.cz/rss/slices/a/604/data.xml'

      expect(estranky.getFeedUrl('article-slice', { values: value })).toBe(expected)
    })

    it('should build the Web Slice of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.estranky.cz',
        section: '118',
      }
      const expected = 'https://example.estranky.cz/rss/slices/s/118/data.xml'

      expect(estranky.getFeedUrl('section-slice', { values: value })).toBe(expected)
    })

    it('should build the Web Slice of a photo folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.estranky.cz',
        folder: '9',
      }
      const expected = 'https://example.estranky.cz/rss/slices/d/9/data.xml'

      expect(estranky.getFeedUrl('photo-folder-slice', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the photo album slice with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.estranky.cz',
      }
      const expected: FeedEntry = {
        uri: 'https://example.estranky.cz/rss/slices/l/photos/data.xml',
        hint: { key: 'estranky:photos-slice' },
      }

      expect(estranky.getFeedEntry('photos-slice', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return every file name of the posts feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.estranky.cz',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.estranky.cz/rss/articles/data.xml',
          'https://example.estranky.cz/rss/articles/photos.xml',
          'https://example.estranky.cz/rss/articles/comments.xml',
        ],
        hint: { key: 'estranky:posts' },
      }

      expect(estranky.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the posts feed on the host of a site page', () => {
      const value = 'https://example.estranky.cz/clanky/'
      const expected = 'https://example.estranky.cz/rss/articles/data.xml'
      const pageFeeds = estranky.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme and host of an http www site page', () => {
      const value = 'http://www.example.estranky.sk/'
      const expected = 'http://www.example.estranky.sk/rss/slices/l/homepage/data.xml'
      const pageFeeds = estranky.forSite(value)

      expect(pageFeeds?.getFeedUrl('homepage-slice')).toBe(expected)
    })

    it('should build the photos feed on a custom domain', () => {
      const value = 'https://www.example.com/fotoalbum/'
      const expected = 'https://www.example.com/rss/photos/data.xml'
      const pageFeeds = estranky.forSite(value)

      expect(pageFeeds?.getFeedUrl('photos')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should return the main URL of %s', (value, expected) => {
      expectMainFeedUrl(estranky, [value, expected], false)
    })

    it('should keep the main posts feed', () => {
      const value = 'https://example.estranky.cz/rss/articles/data.xml'

      expect(estranky.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://example.estranky.cz/rss/articles/data.xml'

      expect(estranky.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a posts feed on a custom domain', () => {
      const value = 'https://www.example.com/rss/articles/photos.xml'

      expect(estranky.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should drop www in front of a site under http', () => {
      const value = 'http://www.example.estranky.cz/rss/articles/data.xml'
      const expected = 'http://example.estranky.cz/rss/articles/data.xml'

      expect(estranky.getMainFeedUrl(value)).toBe(expected)
    })
  })
})
