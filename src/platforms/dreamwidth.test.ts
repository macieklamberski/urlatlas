import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { dreamwidth } from './dreamwidth.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://alice.dreamwidth.org/data/rss', { key: 'dreamwidth:posts', format: 'rss' }],
  ['https://alice.dreamwidth.org/data/rss/', { key: 'dreamwidth:posts', format: 'rss' }],
  ['http://alice.dreamwidth.org/data/rss', { key: 'dreamwidth:posts', format: 'rss' }],
  ['https://alice.dreamwidth.org/data/atom', { key: 'dreamwidth:posts', format: 'atom' }],
  ['https://alice-b.dreamwidth.org/data/atom', { key: 'dreamwidth:posts', format: 'atom' }],
  [
    'https://alice.dreamwidth.org/data/rss?tag=feedback',
    { key: 'dreamwidth:posts-tag', format: 'rss' },
  ],
  ['https://bob.dreamwidth.org/data/rss?tag=café', { key: 'dreamwidth:posts-tag', format: 'rss' }],
  [
    'https://alice.dreamwidth.org/data/atom?tag=fandom%3A+example',
    { key: 'dreamwidth:posts-tag', format: 'atom' },
  ],
  [
    'https://alice.dreamwidth.org/data/atom/?tag=news',
    { key: 'dreamwidth:posts-tag', format: 'atom' },
  ],
  ['https://alice.dreamwidth.org/data/userpics', { key: 'dreamwidth:userpics', format: 'atom' }],
]

const leftAloneUrls = [
  'https://alice.dreamwidth.org/data/rss',
  'http://alice.dreamwidth.org/data/rss',
  'https://alice.dreamwidth.org/data/rss/',
  'https://alice.dreamwidth.org/data/atom',
  'https://alice.dreamwidth.org/data/rss?tag=feedback',
  'https://alice.dreamwidth.org/data/userpics',
  'https://alice.dreamwidth.org/tag/feedback',
  'https://example.com/data/rss',
]

describe('dreamwidth', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(dreamwidth.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a tag page of a journal', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the journal home', () => {
      const value = 'https://alice.dreamwidth.org/'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path under /data', () => {
      const value = 'https://alice.dreamwidth.org/data/foaf'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.dreamwidth.org/data/rss'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www', () => {
      const value = 'https://www.dreamwidth.org/data/rss'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://dreamwidth.org/data/rss'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/data/rss'

      expect(dreamwidth.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of the journal a tag page is on', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should build the Atom posts feed of a journal', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/atom'
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
    })

    it('should build the userpics feed of a journal', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const expected = 'https://alice.dreamwidth.org/data/userpics'
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('userpics', params, 'atom')).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = 'https://alice.dreamwidth.org/tag/feedback'
      const params = { tag: 'feedback' }
      const expected = 'https://alice.dreamwidth.org/data/rss?tag=feedback'
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', params, 'rss')).toBe(expected)
    })

    it('should keep a colon and encode a space in the tag of an Atom tag feed', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = { tag: 'fandom: example' }
      const expected = 'https://alice.dreamwidth.org/data/atom?tag=fandom:%20example'
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', params, 'atom')).toBe(expected)
    })

    it('should encode a non-ASCII letter in a tag', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = { tag: 'café' }
      const expected = 'https://alice.dreamwidth.org/data/rss?tag=caf%C3%A9'
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', params, 'rss')).toBe(expected)
    })

    it('should keep the scheme of an http journal', () => {
      const value = 'http://alice.dreamwidth.org/'
      const params = {}
      const expected = 'http://alice.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should build on the journal host given for a page on the www host', () => {
      const value = 'https://www.dreamwidth.org/users/alice_b'
      const params = { host: 'alice-b.dreamwidth.org' }
      const expected = 'https://alice-b.dreamwidth.org/data/rss'
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts-tag', params, 'rss')).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(dreamwidth.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the userpics feed of a journal with its hint', () => {
      const value = 'https://alice.dreamwidth.org/'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://alice.dreamwidth.org/data/userpics',
        hint: { key: 'dreamwidth:userpics', format: 'atom' },
      }
      const pageFeeds = dreamwidth.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('userpics', params, 'atom')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [dreamwidth])).toBeUndefined()
    })
  })
})
