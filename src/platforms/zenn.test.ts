import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import {
  expectFeedHint,
  expectMainFeedUrl,
  expectMainUrl,
  expectRead,
  expectSchemeRead,
} from './cases.js'
import { zenn } from './zenn.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://zenn.dev/feed', { key: 'zenn:trending' }],
  ['http://zenn.dev/feed', { key: 'zenn:trending' }],
  ['https://zenn.dev/alice99/feed', { key: 'zenn:posts' }],
  ['https://zenn.dev/alice/feed?all=1', { key: 'zenn:all-posts' }],
  ['http://zenn.dev/alice/feed?all=1', { key: 'zenn:all-posts' }],
  ['https://zenn.dev/topics/react/feed', { key: 'zenn:topic' }],
  ['https://zenn.dev/p/team_zenn/feed', { key: 'zenn:publication' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.zenn.dev/feed', { key: 'zenn:trending' }],
  ['https://www.zenn.dev/alice99/feed', { key: 'zenn:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://zenn.dev/feed', 'http://zenn.dev/feed'],
  ['http://zenn.dev/alice/feed?all=1', 'http://zenn.dev/alice/feed?all=1'],
  ['http://zenn.dev/topics/react/feed', 'http://zenn.dev/topics/react/feed'],
  ['http://zenn.dev/p/team_zenn/feed', 'http://zenn.dev/p/team_zenn/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.zenn.dev/feed', 'https://zenn.dev/feed'],
  ['https://www.zenn.dev/alice99/feed', 'https://zenn.dev/alice99/feed'],
]

const feedMainUrls = ['https://zenn.dev/alice/feed?all=1']

const feedLeftAloneUrls = [
  'https://zenn.dev/feed/',
  'http://zenn.dev/alice99',
  'https://example.com/alice99/feed',
]

const pageCases: Array<PageCase> = [
  ['https://zenn.dev/alice99', 'user', { username: 'alice99' }],
  ['https://zenn.dev/alice99/articles/some-article', 'post', { username: 'alice99' }],
  ['https://zenn.dev/topics/react', 'topic', { topic: 'react' }],
  ['https://zenn.dev/topics/react/feed', 'topic', { topic: 'react' }],
  ['https://zenn.dev/p/team_zenn', 'publication', { publication: 'team_zenn' }],
  ['https://zenn.dev/scraps/new', 'scraps', { route: 'new' }],
  ['https://zenn.dev/', 'home', {}],
  ['https://zenn.dev', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.zenn.dev/alice99', 'user', { username: 'alice99' }],
  ['https://zenn.dev/P/team_zenn', 'publication', { publication: 'team_zenn' }],
  ['https://zenn.dev/alice99/', 'user', { username: 'alice99' }],
]

const refusedPageValues: Array<string> = ['https://example.com/alice99', 'https://example.com']

const feedPageCases: Array<PageCase> = [
  ['https://zenn.dev/feed', 'home', { scheme: 'https' }],
  ['https://zenn.dev/alice/feed', 'user', { username: 'alice', scheme: 'https' }],
  ['https://zenn.dev/alice/feed?all=1', 'user', { username: 'alice', scheme: 'https' }],
  ['https://zenn.dev/topics/react/feed', 'topic', { topic: 'react', scheme: 'https' }],
  ['https://zenn.dev/p/example/feed', 'publication', { publication: 'example', scheme: 'https' }],
  [
    'https://zenn.dev/alice/feed?all=0',
    'user',
    {
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://zenn.dev/alice/feed?all=',
    'user',
    {
      username: 'alice',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://zenn.dev/feed', 'https://zenn.dev/'],
  ['https://zenn.dev/alice/feed', 'https://zenn.dev/alice'],
  ['https://zenn.dev/alice/feed?all=1', 'https://zenn.dev/alice'],
  ['https://zenn.dev/topics/react/feed', 'https://zenn.dev/topics/react'],
  ['https://zenn.dev/p/example/feed', 'https://zenn.dev/p/example'],
  ['https://zenn.dev/alice/feed?all=0', 'https://zenn.dev/alice'],
  ['https://zenn.dev/alice/feed?all=', 'https://zenn.dev/alice'],
]

describe('zenn', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(zenn, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://zenn.dev/alice99'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://zenn.dev/topics/react'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a publication page', () => {
      const value = 'https://zenn.dev/p/team_zenn'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://zenn.dev/'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a section of a user', () => {
      const value = 'https://zenn.dev/alice99/articles/feed'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user feed', () => {
      const value = 'https://zenn.dev/alice99/feed/extra'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice99/feed'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of the feed of a topic named feed', () => {
      const value = 'https://zenn.dev/topics/feed/feed'
      const expected: FeedHint = { key: 'zenn:topic' }

      expect(zenn.feeds.getFeedHint(value)).toEqual(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(zenn, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a topic', () => {
      const value = { topic: 'react' }
      const expected = 'https://zenn.dev/topics/react/feed'

      expect(zenn.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of a publication', () => {
      const value = { publication: 'team_zenn' }
      const expected = 'https://zenn.dev/p/team_zenn/feed'

      expect(zenn.feeds.getFeedUrl('publication', { values: value })).toBe(expected)
    })

    it('should build the posts feed of a user', () => {
      const value = { username: 'alice99' }
      const expected = 'https://zenn.dev/alice99/feed'

      expect(zenn.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the all posts feed of a user', () => {
      const value = { username: 'alice99' }
      const expected = 'https://zenn.dev/alice99/feed?all=1'

      expect(zenn.feeds.getFeedUrl('all-posts', { values: value })).toBe(expected)
    })

    it('should build the trending feed', () => {
      const expected = 'https://zenn.dev/feed'

      expect(zenn.feeds.getFeedUrl('trending')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the all posts feed of a user with its hint', () => {
      const value = { username: 'alice99' }
      const expected: FeedEntry = {
        uri: 'https://zenn.dev/alice99/feed?all=1',
        hint: { key: 'zenn:all-posts' },
      }

      expect(zenn.feeds.getFeedEntry('all-posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(zenn, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(zenn, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [zenn])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(zenn, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(zenn.pages, [value, key, params], false)
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(zenn.pages, [value, expected], false)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://zenn.dev/Topics/react'
      const expected = 'topic'
      const page = zenn.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(zenn.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(zenn.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(zenn.pages, [value, key, params], true)
      })
    })
  })
})
