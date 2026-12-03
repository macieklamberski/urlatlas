import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { lichess } from './lichess.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://lichess.org/@/alice/blog.atom', { key: 'lichess:blog' }],
  ['https://lichess.org/@/Al-I_Ce/blog.atom', { key: 'lichess:blog' }],
  ['https://lichess.org/@/Lichess/blog.atom', { key: 'lichess:blog' }],
  ['http://lichess.org/@/alice/blog.atom', { key: 'lichess:blog' }],
  ['https://lichess.org/blog.atom', { key: 'lichess:blog' }],
  ['https://lichess.org/blog/community.atom', { key: 'lichess:community' }],
  ['https://lichess.org/blog/community.atom?lang=de', { key: 'lichess:community' }],
  ['https://lichess.org/blog/community.atom?lang=tk', { key: 'lichess:community' }],
  ['https://lichess.org/blog/community.atom?lang=pt-BR', { key: 'lichess:community' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.lichess.org/@/alice/blog.atom', { key: 'lichess:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://lichess.org/@/alice/blog.atom', 'https://lichess.org/@/alice/blog.atom'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.lichess.org/@/alice/blog.atom', 'https://lichess.org/@/alice/blog.atom'],
]

const pageCases: Array<PageCase> = [
  ['https://lichess.org/@/alice/blog', 'blog', { username: 'alice' }],
  ['https://lichess.org/@/Alice/blog', 'blog', { username: 'Alice' }],
  ['https://lichess.org/@/alice/blog/how-to-report-a-bug/otcAwtvA', 'blog', { username: 'alice' }],
  ['https://lichess.org/blog/community', 'community', {}],
  ['https://lichess.org/blog/community?filter=best', 'community', {}],
  ['https://lichess.org/fr/blog/community', 'community', { language: 'fr' }],
  ['https://lichess.org/FR/blog/community', 'community', { language: 'FR' }],
  ['https://lichess.org/blog/topic/Chess', 'topic', { topic: 'Chess' }],
  ['https://lichess.org/blog', 'officialBlog', {}],
  [
    'https://lichess.org/blog/W3WeMyQAACQAdfAL/7-piece-syzygy-tablebases',
    'officialBlog',
    { id: 'W3WeMyQAACQAdfAL', slug: '7-piece-syzygy-tablebases' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://lichess.org/blog/community/', 'community', {}],
  ['https://lichess.org/Blog/', 'officialBlog', {}],
]

const refusedPageValues: Array<string> = [
  'https://lichess.org/',
  'https://lichess.org/@/alice',
  'https://lichess.org/@/a.b/blog',
  'https://lichess.org/abcd/blog/community',
  'https://lichess.org/blog/topic',
  'https://lichess.org/blog/a/b/c',
  'https://example.com/blog',
  'not-a-url',
]

describe('lichess', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = lichess.feeds.readUrl(value)

      expect(lichess.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a community feed under a code that names no language', () => {
      const value = 'https://lichess.org/blog/community.atom?lang=xx'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community feed under a language name', () => {
      const value = 'https://lichess.org/blog/community.atom?lang=french'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community feed under a language prefix', () => {
      const value = 'https://lichess.org/fr/blog/community.atom'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site updates feed', () => {
      const value = 'https://lichess.org/feed.atom'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user blog page', () => {
      const value = 'https://lichess.org/@/alice/blog'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community blog page', () => {
      const value = 'https://lichess.org/de/blog/community'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://lichess.org/@/alice'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed on another host', () => {
      const value = 'https://example.com/@/alice/blog.atom'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(lichess.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(lichess.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://lichess.org/@/alice/blog.atom'

      expect(lichess.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the official blog feed as the blog of the user Lichess', () => {
      const value = {}
      const expected = 'https://lichess.org/@/Lichess/blog.atom'

      expect(lichess.feeds.getFeedUrl('blog', { values: value, variant: 'official' })).toBe(
        expected,
      )
    })

    it('should build the official blog feed and not the blog of a user passed with it', () => {
      const value = { username: 'alice' }
      const expected = 'https://lichess.org/@/Lichess/blog.atom'

      expect(lichess.feeds.getFeedUrl('blog', { values: value, variant: 'official' })).toBe(
        expected,
      )
    })

    it('should keep the case of a username', () => {
      const value = { username: 'Al-I_Ce' }
      const expected = 'https://lichess.org/@/Al-I_Ce/blog.atom'

      expect(lichess.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should encode a space and a slash in a username', () => {
      const value = { username: 'alice b/c' }
      const expected = 'https://lichess.org/@/alice%20b%2Fc/blog.atom'

      expect(lichess.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the community feed', () => {
      const value = {}
      const expected = 'https://lichess.org/blog/community.atom'

      expect(lichess.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should build the community feed of a language', () => {
      const value = { language: 'de' }
      const expected = 'https://lichess.org/blog/community.atom?lang=de'

      expect(lichess.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should keep the case of an uppercase language code', () => {
      const value = { language: 'FR' }
      const expected = 'https://lichess.org/blog/community.atom?lang=FR'

      expect(lichess.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the community feed of a language with its hint', () => {
      const value = { language: 'de' }
      const expected: FeedEntry = {
        uri: 'https://lichess.org/blog/community.atom?lang=de',
        hint: { key: 'lichess:community' },
      }

      expect(lichess.feeds.getFeedEntry('community', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = lichess.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [lichess])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a user blog feed already on its main URL', () => {
      const value = 'https://lichess.org/@/alice/blog.atom'

      expect(getMainFeedUrl(value, [lichess])).toBe(value)
    })

    it('should return undefined for the official blog feed at its short path, which names no user', () => {
      const value = 'https://lichess.org/blog.atom'

      expect(getMainFeedUrl(value, [lichess])).toBeUndefined()
    })

    it('should keep a language community feed already on its main URL', () => {
      const value = 'https://lichess.org/blog/community.atom?lang=de'

      expect(getMainFeedUrl(value, [lichess])).toBe(value)
    })

    it('should return undefined for a community feed under a code that names no language', () => {
      const value = 'https://lichess.org/blog/community.atom?lang=xx'

      expect(getMainFeedUrl(value, [lichess])).toBeUndefined()
    })

    it('should return undefined for a user blog page', () => {
      const value = 'https://lichess.org/@/alice/blog'

      expect(getMainFeedUrl(value, [lichess])).toBeUndefined()
    })

    it('should return undefined for a blog feed on another host', () => {
      const value = 'https://example.com/@/alice/blog.atom'

      expect(getMainFeedUrl(value, [lichess])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [lichess])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = lichess.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(lichess.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://lichess.org/@/alice/Blog'
      const page = lichess.pages.readUrl(value)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = lichess.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
