import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { seesaa } from './seesaa.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.seesaa.net/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['http://alice.seesaa.net/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['https://alice.seesaa.net/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['http://alice.seesaa.net/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['https://alice.seesaa.net/index_custom.rdf', { key: 'seesaa:podcast', format: 'rss' }],
  ['https://alice.seesaa.space/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['https://alice.seesaa.space/index_custom.rdf', { key: 'seesaa:podcast', format: 'rss' }],
  ['https://alice.seesaa.co.jp/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['https://alice.iiblog.jp/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['https://alice.sokuho.org/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['http://alice.stablo.jp/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['http://alice.stablo.jp/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['https://alice.xblog.jp/index_custom.rdf', { key: 'seesaa:podcast', format: 'rss' }],
  ['https://alice.gurume.net/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['https://alice.ryokou.me/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['https://alice.yarikomi.org/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
]

const stabloMainFeedUrls: Array<string> = [
  'http://alice.stablo.jp/index20.rdf',
  'http://alice.stablo.jp/index.rdf',
  'http://alice.stablo.jp/index_custom.rdf',
]

describe('seesaa', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(seesaa, [value, expected], false)
    })

    it('should return undefined for an article page', () => {
      const value = 'https://alice.seesaa.net/article/123.html'

      expect(seesaa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name the table does not hold', () => {
      const value = 'https://alice.seesaa.net/index.xml'

      expect(seesaa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name below a path', () => {
      const value = 'https://alice.seesaa.net/category/index20.rdf'

      expect(seesaa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a blog image host', () => {
      const value = 'https://alice.up.seesaa.net/index.rdf'

      expect(seesaa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://seesaa.net/index.rdf'

      expect(seesaa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.seesaa.net/index.rdf'

      expect(seesaa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a listed domain under another top-level domain', () => {
      const value = 'https://alice.iiblog.com/index20.rdf'

      expect(seesaa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/index.rdf'

      expect(seesaa.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'alice.seesaa.net',
      }
      const expected = 'https://alice.seesaa.net/index20.rdf'

      expect(seesaa.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RDF posts feed of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'alice.seesaa.net',
      }
      const expected = 'https://alice.seesaa.net/index.rdf'

      expect(seesaa.getFeedUrl('posts', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the posts feed of a stablo.jp blog over http', () => {
      const value = {
        scheme: 'http',
        host: 'alice.stablo.jp',
      }
      const expected = 'http://alice.stablo.jp/index20.rdf'

      expect(seesaa.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the podcast feed of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'alice.seesaa.net',
      }
      const expected = 'https://alice.seesaa.net/index_custom.rdf'

      expect(seesaa.getFeedUrl('podcast', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RDF posts feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'alice.seesaa.net',
      }
      const expected: FeedEntry = {
        uri: 'https://alice.seesaa.net/index.rdf',
        hint: {
          key: 'seesaa:posts',
          format: 'rdf',
        },
      }

      expect(seesaa.getFeedEntry('posts', { values: value, format: 'rdf' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the posts feed on the host of an article page', () => {
      const value = 'https://alice.seesaa.net/article/123.html'
      const expected = 'https://alice.seesaa.net/index20.rdf'
      const pageFeeds = seesaa.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the posts feed under the scheme of an https stablo.jp page', () => {
      const value = 'https://alice.stablo.jp/'
      const expected = 'https://alice.stablo.jp/index20.rdf'
      const pageFeeds = seesaa.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the podcast feed under a scheme passed for an http page', () => {
      const value = 'http://alice.xblog.jp/'
      const params = { scheme: 'https' }
      const expected = 'https://alice.xblog.jp/index_custom.rdf'
      const pageFeeds = seesaa.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(stabloMainFeedUrls)('should keep %s, a stablo.jp feed over http', (value) => {
      expectMainFeedUrl(seesaa, [value, value], false)
    })

    it('should keep an RDF posts feed, which is no alias of the RSS feed', () => {
      const value = 'https://alice.seesaa.net/index.rdf'

      expect(seesaa.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/index20.rdf'

      expect(seesaa.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
