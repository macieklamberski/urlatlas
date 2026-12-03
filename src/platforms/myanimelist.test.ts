import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
  ['http://myanimelist.net/rss/news.xml', 'https://myanimelist.net/rss/news.xml'],
  [
    'http://myanimelist.net/rss.php?type=rw&u=AliceFox',
    'https://myanimelist.net/rss.php?type=rw&u=AliceFox',
  ],
  [
    'https://myanimelist.net/rss.php?u=AliceFox&type=rw',
    'https://myanimelist.net/rss.php?type=rw&u=AliceFox',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.myanimelist.net/rss/news.xml', 'https://myanimelist.net/rss/news.xml'],
  ['https://www.myanimelist.net/rss/news.xml', 'https://myanimelist.net/rss/news.xml'],
  [
    'https://www.myanimelist.net/rss.php?type=rw&u=AliceFox',
    'https://myanimelist.net/rss.php?type=rw&u=AliceFox',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://myanimelist.net/profile/Bob', 'profile', { username: 'Bob' }],
  ['https://myanimelist.net/animelist/Bob', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/mangalist/Bob', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/history/Bob', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/profile/Bob/reviews', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/news', 'news', {}],
  ['https://myanimelist.net/featured/', 'featured', {}],
  ['https://myanimelist.net/anime/1/Cowboy_Bebop', 'news', {}],
  ['https://myanimelist.net/', 'news', {}],
  ['https://myanimelist.net/profile/alice&type=rm', 'profile', { username: 'alice&type=rm' }],
  ['https://myanimelist.net/profile/a%2Bb', 'profile', { username: 'a+b' }],
  ['https://myanimelist.net/News', 'news', {}],
  ['https://myanimelist.net/news/12345-some-anime-news', 'news', {}],
  ['https://myanimelist.net/featured', 'featured', {}],
  ['https://myanimelist.net/featured/12345-some-feature', 'featured', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://myanimelist.net/profile/Bob/', 'profile', { username: 'Bob' }],
  ['https://www.myanimelist.net/animelist/Bob', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/Profile/Bob', 'profile', { username: 'Bob' }],
  ['https://myanimelist.net/Featured', 'featured', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/profile/Bob',
  'https://example.com',
  'not-a-url',
]

describe('myanimelist', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = myanimelist.feeds.readUrl(value)

      expect(myanimelist.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a feed URL without a list type', () => {
      const value = 'https://myanimelist.net/rss.php?u=AliceFox'

      expect(myanimelist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed URL without a user', () => {
      const value = 'https://myanimelist.net/rss.php?type=rw'

      expect(myanimelist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a list type no row names', () => {
      const value = 'https://myanimelist.net/rss.php?type=xx&u=AliceFox'

      expect(myanimelist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file under /rss', () => {
      const value = 'https://myanimelist.net/rss/other.xml'

      expect(myanimelist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://myanimelist.net/profile/AliceFox'

      expect(myanimelist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed path on another host', () => {
      const value = 'https://example.com/rss/news.xml'

      expect(myanimelist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a list feed on another host', () => {
      const value = 'https://example.com/rss.php?type=rw&u=AliceFox'

      expect(myanimelist.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(myanimelist.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed', () => {
      const expected = 'https://myanimelist.net/rss/news.xml'

      expect(myanimelist.feeds.getFeedUrl('news')).toBe(expected)
    })

    it('should build the featured articles feed', () => {
      const expected = 'https://myanimelist.net/rss/featured.xml'

      expect(myanimelist.feeds.getFeedUrl('featured')).toBe(expected)
    })

    it('should build the anime list feed of a user', () => {
      const value = { username: 'AliceFox' }
      const expected = 'https://myanimelist.net/rss.php?type=rw&u=AliceFox'

      expect(myanimelist.feeds.getFeedUrl('anime', { values: value })).toBe(expected)
    })

    it('should build the manga list feed of a user', () => {
      const value = { username: 'AliceFox' }
      const expected = 'https://myanimelist.net/rss.php?type=rm&u=AliceFox'

      expect(myanimelist.feeds.getFeedUrl('manga', { values: value })).toBe(expected)
    })

    it('should build the recently watched feed of a user', () => {
      const value = { username: 'AliceFox' }
      const expected = 'https://myanimelist.net/rss.php?type=rwe&u=AliceFox'

      expect(myanimelist.feeds.getFeedUrl('recently-watched', { values: value })).toBe(expected)
    })

    it('should build the recently read feed of a user', () => {
      const value = { username: 'Bob-san' }
      const expected = 'https://myanimelist.net/rss.php?type=rrm&u=Bob-san'

      expect(myanimelist.feeds.getFeedUrl('recently-read', { values: value })).toBe(expected)
    })

    it('should build the blog feed of a user', () => {
      const value = { username: 'Bob-san' }
      const expected = 'https://myanimelist.net/rss.php?type=blog&u=Bob-san'

      expect(myanimelist.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should keep a username with & inside the u query value', () => {
      const value = { username: 'alice&type=rm' }
      const expected = 'https://myanimelist.net/rss.php?type=rw&u=alice%26type=rm'

      expect(myanimelist.feeds.getFeedUrl('anime', { values: value })).toBe(expected)
    })

    it('should escape a + in a username', () => {
      const value = { username: 'a+b' }
      const expected = 'https://myanimelist.net/rss.php?type=rw&u=a%2Bb'

      expect(myanimelist.feeds.getFeedUrl('anime', { values: value })).toBe(expected)
    })

    it('should return undefined for the anime list feed without a username', () => {
      const value = {}

      expect(myanimelist.feeds.getFeedUrl('anime', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = myanimelist.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [myanimelist])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep the news feed already on its main URL', () => {
      const value = 'https://myanimelist.net/rss/news.xml'

      expect(getMainFeedUrl(value, [myanimelist])).toBe(value)
    })

    it('should keep an anime list feed already on its main URL', () => {
      const value = 'https://myanimelist.net/rss.php?type=rw&u=AliceFox'

      expect(getMainFeedUrl(value, [myanimelist])).toBe(value)
    })

    it('should return undefined for a feed URL without a list type', () => {
      const value = 'http://myanimelist.net/rss.php?u=AliceFox'

      expect(getMainFeedUrl(value, [myanimelist])).toBeUndefined()
    })

    it('should return undefined for the news feed path on another host', () => {
      const value = 'http://example.com/rss/news.xml'

      expect(getMainFeedUrl(value, [myanimelist])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [myanimelist])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = myanimelist.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(myanimelist.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://myanimelist.net/Profile/Bob'
      const page = myanimelist.pages.readUrl(value)

      expect(page?.key).toBe('profile')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = myanimelist.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should keep a user image with its signature', () => {
      const value =
        'https://cdn.myanimelist.net/s/common/userimages/c3f4dc4a-ef1f-48d2-970b-cd23a8cc37ad_225w?s=012c053fba954194fcef80b68f1e13c3'
      const expected =
        'https://cdn.myanimelist.net/s/common/userimages/c3f4dc4a-ef1f-48d2-970b-cd23a8cc37ad_225w?s=012c053fba954194fcef80b68f1e13c3'

      expect(myanimelist.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should read the question mark as a placeholder', () => {
      const value = 'https://cdn.myanimelist.net/images/questionmark_50.gif'
      const expected = 'placeholder'
      const key = myanimelist.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should not read an image outside the user images', () => {
      const value = 'https://cdn.myanimelist.net/images/logo.png'

      expect(myanimelist.favicons.readUrl(value)).toBeUndefined()
    })
  })
})
