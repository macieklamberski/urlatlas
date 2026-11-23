import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { zenn } from './zenn.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://zenn.dev/feed', { key: 'zenn:trending' }],
  ['https://zenn.dev/feed/', { key: 'zenn:trending' }],
  ['http://zenn.dev/feed', { key: 'zenn:trending' }],
  ['https://www.zenn.dev/feed', { key: 'zenn:trending' }],
  ['https://zenn.dev/alice99/feed', { key: 'zenn:posts' }],
  ['https://www.zenn.dev/alice99/feed', { key: 'zenn:posts' }],
  ['https://zenn.dev/alice/feed?all=1', { key: 'zenn:all-posts' }],
  ['http://zenn.dev/alice/feed?all=1', { key: 'zenn:all-posts' }],
  ['https://zenn.dev/topics/react/feed', { key: 'zenn:topic' }],
  ['https://zenn.dev/p/team_zenn/feed', { key: 'zenn:publication' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://zenn.dev/feed', 'https://zenn.dev/feed'],
  ['https://www.zenn.dev/feed', 'https://zenn.dev/feed'],
  ['https://www.zenn.dev/alice99/feed', 'https://zenn.dev/alice99/feed'],
  ['http://zenn.dev/alice/feed?all=1', 'https://zenn.dev/alice/feed?all=1'],
  ['http://zenn.dev/topics/react/feed', 'https://zenn.dev/topics/react/feed'],
  ['http://zenn.dev/p/team_zenn/feed', 'https://zenn.dev/p/team_zenn/feed'],
]

const feedLeftAloneUrls = [
  'https://zenn.dev/feed',
  'https://zenn.dev/alice99/feed',
  'https://zenn.dev/alice/feed?all=1',
  'https://zenn.dev/topics/react/feed',
  'https://zenn.dev/p/team_zenn/feed',
  'http://zenn.dev/alice99',
  'https://example.com/alice99/feed',
]

const pageCases: Array<PageCase> = [
  ['https://zenn.dev/alice99', 'user', { username: 'alice99' }],
  [
    'https://zenn.dev/alice99/articles/some-article',
    'post',
    { username: 'alice99', tail: ['articles', 'some-article'] },
  ],
  ['https://www.zenn.dev/alice99', 'user', { username: 'alice99' }],
  ['https://zenn.dev/topics/react', 'topic', { topic: 'react' }],
  ['https://zenn.dev/Topics/react', 'topic', { topic: 'react' }],
  ['https://zenn.dev/topics/react/feed', 'topic', { topic: 'react', tail: ['feed'] }],
  ['https://zenn.dev/p/team_zenn', 'publication', { publication: 'team_zenn' }],
  ['https://zenn.dev/P/team_zenn', 'publication', { publication: 'team_zenn' }],
  ['https://zenn.dev/', 'home', {}],
  ['https://zenn.dev', 'home', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/alice99',
  'https://example.com',
  'not-a-url',
]

describe('zenn', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(zenn.feeds.getFeedHint(value)).toEqual(expected)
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

    it('should return undefined for the page of a topic named feed', () => {
      const value = 'https://zenn.dev/topics/feed'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the page of a publication named feed', () => {
      const value = 'https://zenn.dev/p/feed'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the page of a topic named feed under all=1', () => {
      const value = 'https://zenn.dev/topics/feed?all=1'

      expect(zenn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of the feed of a topic named feed', () => {
      const value = 'https://zenn.dev/topics/feed/feed'
      const expected: FeedHint = { key: 'zenn:topic' }

      expect(zenn.feeds.getFeedHint(value)).toEqual(expected)
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a topic', () => {
      const value = { topic: 'react' }
      const expected = 'https://zenn.dev/topics/react/feed'

      expect(zenn.feeds.getFeedUrl('topic', value)).toBe(expected)
    })

    it('should encode a hash in a topic', () => {
      const value = { topic: 'c#' }
      const expected = 'https://zenn.dev/topics/c%23/feed'

      expect(zenn.feeds.getFeedUrl('topic', value)).toBe(expected)
    })

    it('should return undefined for the topic feed without a topic', () => {
      const value = {}

      expect(zenn.feeds.getFeedUrl('topic', value)).toBeUndefined()
    })

    it('should build the feed of a publication', () => {
      const value = { publication: 'team_zenn' }
      const expected = 'https://zenn.dev/p/team_zenn/feed'

      expect(zenn.feeds.getFeedUrl('publication', value)).toBe(expected)
    })

    it('should return undefined for the publication feed without a publication', () => {
      const value = {}

      expect(zenn.feeds.getFeedUrl('publication', value)).toBeUndefined()
    })

    it('should build the posts feed of a user', () => {
      const value = { username: 'alice99' }
      const expected = 'https://zenn.dev/alice99/feed'

      expect(zenn.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(zenn.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should build the all posts feed of a user', () => {
      const value = { username: 'alice99' }
      const expected = 'https://zenn.dev/alice99/feed?all=1'

      expect(zenn.feeds.getFeedUrl('all-posts', value)).toBe(expected)
    })

    it('should return undefined for the all posts feed without a username', () => {
      const value = {}

      expect(zenn.feeds.getFeedUrl('all-posts', value)).toBeUndefined()
    })

    it('should return undefined for the posts feed of the topics route', () => {
      const value = { username: 'topics' }

      expect(zenn.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should return undefined for the all posts feed of the publication route', () => {
      const value = { username: 'p' }

      expect(zenn.feeds.getFeedUrl('all-posts', value)).toBeUndefined()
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

      expect(zenn.feeds.getFeedEntry('all-posts', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [zenn])).toBe(expected)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [zenn])).toBeUndefined()
    })

    it('should return undefined for the page of a topic named feed', () => {
      const value = 'https://www.zenn.dev/topics/feed'

      expect(getMainFeedUrl(value, [zenn])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = zenn.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(zenn.pages.read(value)).toBeUndefined()
    })
  })
})
