import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { twoday } from './twoday.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.twoday.net/rss', { key: 'twoday:posts' }],
  ['https://alice.twoday.net/index.rdf', { key: 'twoday:posts' }],
  ['https://alice.twoday.net/rss.xml', { key: 'twoday:posts' }],
  ['http://alice.twoday.net/index.rdf', { key: 'twoday:posts' }],
  ['https://alice.twoday.net/summary.rdf', { key: 'twoday:summary' }],
  ['https://alice.twoday.net/topics/Wo+der+Hase+hinlief/index.rdf', { key: 'twoday:topic' }],
  ['https://alice.twoday.net/topics/Wo+der+Hase+hinlief/rss', { key: 'twoday:topic' }],
  [
    'https://alice.twoday.net/topics/kreative+einsatzm%C3%B6glichkeiten/index.rdf',
    { key: 'twoday:topic' },
  ],
  ['https://alice.twoday.net/latestcomments.rdf', { key: 'twoday:comments' }],
  ['http://alice.twoday.net/latestcomments.rdf', { key: 'twoday:comments' }],
  ['https://alice.twoday.net/comments.rdf', { key: 'twoday:commented' }],
  ['http://alice.twoday.net/comments.rdf', { key: 'twoday:commented' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.twoday.net/TOPICS/Fuer+eilige+Leser/index.rdf', { key: 'twoday:topic' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.twoday.net/index.rdf', 'https://alice.twoday.net/rss'],
  ['https://alice.twoday.net/rss.xml', 'https://alice.twoday.net/rss'],
  ['http://alice.twoday.net/index.rdf', 'http://alice.twoday.net/rss'],
  [
    'https://alice.twoday.net/topics/Wo+der+Hase+hinlief/rss',
    'https://alice.twoday.net/topics/Wo+der+Hase+hinlief/index.rdf',
  ],
]

const feedMainUrls = [
  'https://alice.twoday.net/rss',
  'http://alice.twoday.net/rss',
  'https://alice.twoday.net/summary.rdf',
  'https://alice.twoday.net/topics/Wo%2Bder%2BHase%2Bhinlief/index.rdf',
  'https://alice.twoday.net/latestcomments.rdf',
  'https://alice.twoday.net/comments.rdf',
]

const feedLeftAloneUrls = [
  'https://alice.twoday.net/stories/1022710479/',
  'https://www.twoday.net/index.rdf',
  'https://example.com/index.rdf',
]

const pageCases: Array<PageCase> = [
  ['https://alice.twoday.net/', 'blog', { blog: 'alice', domain: 'twoday.net', scheme: 'https' }],
  [
    'https://alice.twoday.net/stories/1022710479/',
    'blog',
    { blog: 'alice', domain: 'twoday.net', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/topics/',
    'blog',
    { blog: 'alice', domain: 'twoday.net', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/topics/Wo+der+Hase+hinlief/',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: 'Wo+der+Hase+hinlief', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/topics/kreative+einsatzm%C3%B6glichkeiten',
    'topic',
    {
      blog: 'alice',
      domain: 'twoday.net',
      topic: 'kreative+einsatzmöglichkeiten',
      scheme: 'https',
    },
  ],
  [
    'https://alice.twoday.net/topics/.Der+Rest/?start=10',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: '.Der+Rest', scheme: 'https' },
  ],
  [
    'http://alice.twoday.net/stories/1022710479/',
    'blog',
    { blog: 'alice', domain: 'twoday.net', scheme: 'http' },
  ],
  [
    'http://alice.twoday.net/topics/Wo+der+Hase+hinlief/',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: 'Wo+der+Hase+hinlief', scheme: 'http' },
  ],
  [
    'https://alice.twoday.net/index.rdf',
    'blog',
    { blog: 'alice', domain: 'twoday.net', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/topics/Wo+der+Hase+hinlief/rss',
    'topic',
    {
      blog: 'alice',
      domain: 'twoday.net',
      topic: 'Wo+der+Hase+hinlief',
      scheme: 'https',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.twoday.net/TOPICS/Fuer+eilige+Leser/',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: 'Fuer+eilige+Leser', scheme: 'https' },
  ],
  [
    'https://alice.twoday.net/TOPICS/Wo+der+Hase+hinlief/',
    'topic',
    { blog: 'alice', domain: 'twoday.net', topic: 'Wo+der+Hase+hinlief', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.twoday.net/',
  'https://twoday.net/',
  'https://www.twoday.net/',
  'https://example.com/topics/Wo+der+Hase+hinlief/',
  'https://example.com/',
  'not-a-url',
]

describe('twoday', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = twoday.feeds.readUrl(value)

      expect(twoday.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a story page', () => {
      const value = 'https://alice.twoday.net/stories/1022710479/'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://alice.twoday.net/'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://alice.twoday.net/topics/Reisen/'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts alias file below a topic', () => {
      const value = 'https://alice.twoday.net/topics/Reisen/rss.xml'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic feed without a topic', () => {
      const value = 'https://alice.twoday.net/topics/index.rdf'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file no row names', () => {
      const value = 'https://alice.twoday.net/atom.xml'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the platform news feed', () => {
      const value = 'https://www.twoday.net/rss'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://twoday.net/index.rdf'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.twoday.net/index.rdf'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/index.rdf'

      expect(twoday.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(twoday.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://alice.twoday.net/stories/1022710479/'
      const expected = 'https://alice.twoday.net/rss'
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the summary feed of the blog a page is on', () => {
      const value = 'https://alice.twoday.net/'
      const expected = 'https://alice.twoday.net/summary.rdf'
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('summary')).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = 'https://alice.twoday.net/topics/Reisen/'
      const params = { topic: 'Reisen' }
      const expected = 'https://alice.twoday.net/topics/Reisen/index.rdf'
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should escape a plus in a topic', () => {
      const value = 'https://alice.twoday.net/topics/Wo+der+Hase+hinlief/'
      const params = { topic: 'Wo+der+Hase+hinlief' }
      const expected = 'https://alice.twoday.net/topics/Wo%2Bder%2BHase%2Bhinlief/index.rdf'
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should encode a space in a topic', () => {
      const value = 'https://alice.twoday.net/'
      const params = { topic: 'Wo der Hase hinlief' }
      const expected = 'https://alice.twoday.net/topics/Wo%20der%20Hase%20hinlief/index.rdf'
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should return undefined for the topic feed without a topic', () => {
      const value = 'https://alice.twoday.net/'
      const params = {}
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBeUndefined()
    })

    it('should build the comments feed of the blog a page is on', () => {
      const value = 'https://alice.twoday.net/'
      const expected = 'https://alice.twoday.net/latestcomments.rdf'
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should build the commented stories feed of the blog a page is on', () => {
      const value = 'https://alice.twoday.net/'
      const expected = 'https://alice.twoday.net/comments.rdf'
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('commented')).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://alice.twoday.net/'
      const expected = 'http://alice.twoday.net/rss'
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(twoday.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed as rss, index.rdf and rss.xml', () => {
      const value = 'https://alice.twoday.net/'
      const expected: FeedSpellings = {
        uri: [
          'https://alice.twoday.net/rss',
          'https://alice.twoday.net/index.rdf',
          'https://alice.twoday.net/rss.xml',
        ],
        hint: { key: 'twoday:posts' },
      }
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts')).toEqual(expected)
    })

    it('should return the topic feed as index.rdf and rss', () => {
      const value = 'https://alice.twoday.net/topics/Reisen/'
      const params = { topic: 'Reisen' }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.twoday.net/topics/Reisen/index.rdf',
          'https://alice.twoday.net/topics/Reisen/rss',
        ],
        hint: { key: 'twoday:topic' },
      }
      const pageFeeds = twoday.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('topic', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = twoday.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [twoday])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = twoday.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [twoday])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [twoday])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = twoday.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(twoday.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://alice.twoday.net/Topics/kreative+einsatzm%C3%B6glichkeiten'
      const page = twoday.pages.readUrl(value)

      expect(page?.key).toBe('topic')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = twoday.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
