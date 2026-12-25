import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { myanimelist } from './myanimelist.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://myanimelist.net/rss/news.xml', { key: 'myanimelist:news' }],
  ['https://myanimelist.net/rss/featured.xml', { key: 'myanimelist:featured' }],
  ['https://myanimelist.net/rss.php?type=rw&u=AliceFox', { key: 'myanimelist:anime' }],
  ['https://myanimelist.net/rss.php?u=AliceFox&type=rw', { key: 'myanimelist:anime' }],
  ['https://myanimelist.net/rss.php?type=rm&u=AliceFox', { key: 'myanimelist:manga' }],
  ['https://myanimelist.net/rss.php?type=rwe&u=AliceFox', { key: 'myanimelist:recently-watched' }],
  ['https://myanimelist.net/rss.php?type=rrm&u=Bob-san', { key: 'myanimelist:recently-read' }],
  ['https://myanimelist.net/rss.php?type=blog&u=Bob-san', { key: 'myanimelist:blog' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.myanimelist.net/rss/news.xml', { key: 'myanimelist:news' }],
  ['https://www.myanimelist.net/rss.php?type=rw&u=AliceFox', { key: 'myanimelist:anime' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://myanimelist.net/rss/news.xml', 'http://myanimelist.net/rss/news.xml'],
  [
    'http://myanimelist.net/rss.php?type=rw&u=AliceFox',
    'http://myanimelist.net/rss.php?type=rw&u=AliceFox',
  ],
  [
    'https://myanimelist.net/rss.php?u=AliceFox&type=rw',
    'https://myanimelist.net/rss.php?type=rw&u=AliceFox',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.myanimelist.net/rss/news.xml', 'http://myanimelist.net/rss/news.xml'],
  ['https://www.myanimelist.net/rss/news.xml', 'https://myanimelist.net/rss/news.xml'],
  [
    'https://www.myanimelist.net/rss.php?type=rw&u=AliceFox',
    'https://myanimelist.net/rss.php?type=rw&u=AliceFox',
  ],
]

describe('myanimelist', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(myanimelist, [value, expected], false)
    })

    it('should return undefined for a feed URL without a list type', () => {
      const value = 'https://myanimelist.net/rss.php?u=AliceFox'

      expect(myanimelist.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed URL without a user', () => {
      const value = 'https://myanimelist.net/rss.php?type=rw'

      expect(myanimelist.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a list type no row names', () => {
      const value = 'https://myanimelist.net/rss.php?type=xx&u=AliceFox'

      expect(myanimelist.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file under /rss', () => {
      const value = 'https://myanimelist.net/rss/other.xml'

      expect(myanimelist.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://myanimelist.net/profile/AliceFox'

      expect(myanimelist.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed path on another host', () => {
      const value = 'https://example.com/rss/news.xml'

      expect(myanimelist.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a list feed on another host', () => {
      const value = 'https://example.com/rss.php?type=rw&u=AliceFox'

      expect(myanimelist.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(myanimelist, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed', () => {
      const expected = 'https://myanimelist.net/rss/news.xml'

      expect(myanimelist.getFeedUrl('news')).toBe(expected)
    })

    it('should build the featured articles feed', () => {
      const expected = 'https://myanimelist.net/rss/featured.xml'

      expect(myanimelist.getFeedUrl('featured')).toBe(expected)
    })

    it('should build the anime list feed of a user', () => {
      const value = { username: 'AliceFox' }
      const expected = 'https://myanimelist.net/rss.php?type=rw&u=AliceFox'

      expect(myanimelist.getFeedUrl('anime', { values: value })).toBe(expected)
    })

    it('should build the manga list feed of a user', () => {
      const value = { username: 'AliceFox' }
      const expected = 'https://myanimelist.net/rss.php?type=rm&u=AliceFox'

      expect(myanimelist.getFeedUrl('manga', { values: value })).toBe(expected)
    })

    it('should build the recently watched feed of a user', () => {
      const value = { username: 'AliceFox' }
      const expected = 'https://myanimelist.net/rss.php?type=rwe&u=AliceFox'

      expect(myanimelist.getFeedUrl('recently-watched', { values: value })).toBe(expected)
    })

    it('should build the recently read feed of a user', () => {
      const value = { username: 'Bob-san' }
      const expected = 'https://myanimelist.net/rss.php?type=rrm&u=Bob-san'

      expect(myanimelist.getFeedUrl('recently-read', { values: value })).toBe(expected)
    })

    it('should build the blog feed of a user', () => {
      const value = { username: 'Bob-san' }
      const expected = 'https://myanimelist.net/rss.php?type=blog&u=Bob-san'

      expect(myanimelist.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(myanimelist, [value, expected], false)
    })

    it('should keep an anime list feed already on its main URL', () => {
      const value = 'https://myanimelist.net/rss.php?type=rw&u=AliceFox'

      expect(myanimelist.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed URL without a list type', () => {
      const value = 'http://myanimelist.net/rss.php?u=AliceFox'

      expect(myanimelist.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for the news feed path on another host', () => {
      const value = 'http://example.com/rss/news.xml'

      expect(myanimelist.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(myanimelist, [value, expected], true)
      })
    })
  })
})
