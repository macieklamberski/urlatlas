import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { promodj } from './promodj.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://promodj.com/dj.someartist/podcast.xml', { key: 'promodj:podcast' }],
  ['https://promodj.com/dj.someartist/podcast_alt.xml', { key: 'promodj:podcast' }],
  ['https://promodj.com/SomeArtist/podcast.xml', { key: 'promodj:podcast' }],
  ['https://promodj.com/dj.someartist/rss.xml', { key: 'promodj:content' }],
  ['https://promodj.com/dj.someartist/blog.xml', { key: 'promodj:blog' }],
  ['https://promodj.com/dj.someartist/bookmarks.xml', { key: 'promodj:favorites' }],
  ['https://promodj.com/dj.someartist/avisha.xml', { key: 'promodj:events' }],
  [
    'https://promodj.com/bobina/groups/66003/Russia_Goes_Clubbing_Weekly_Radioshow/rss.xml',
    { key: 'promodj:group' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.promodj.com/SomeArtist/podcast.xml', { key: 'promodj:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://promodj.com/dj.someartist/podcast_alt.xml',
    'https://promodj.com/dj.someartist/podcast.xml',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.promodj.com/SomeArtist/podcast.xml', 'http://promodj.com/SomeArtist/podcast.xml'],
]

describe('promodj', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(promodj, [value, expected], false)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://promodj.com/dj.someartist'

      expect(promodj.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a genre feed', () => {
      const value = 'https://promodj.com/mixes/house/rss.xml'

      expect(promodj.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file at the site root', () => {
      const value = 'https://promodj.com/rss.xml'

      expect(promodj.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file no row names', () => {
      const value = 'https://promodj.com/dj.someartist/music.xml'

      expect(promodj.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another subdomain', () => {
      const value = 'https://m.promodj.com/dj.someartist/rss.xml'

      expect(promodj.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/dj.someartist/podcast.xml'

      expect(promodj.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(promodj, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a user', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/podcast.xml'

      expect(promodj.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should keep the case of a username', () => {
      const value = { username: 'SomeArtist' }
      const expected = 'https://promodj.com/SomeArtist/podcast.xml'

      expect(promodj.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the content feed of a user', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/rss.xml'

      expect(promodj.getFeedUrl('content', { values: value })).toBe(expected)
    })

    it('should build the blog feed of a user', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/blog.xml'

      expect(promodj.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the favorites feed of a user at bookmarks.xml', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/bookmarks.xml'

      expect(promodj.getFeedUrl('favorites', { values: value })).toBe(expected)
    })

    it('should build the events feed of a user at avisha.xml', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/avisha.xml'

      expect(promodj.getFeedUrl('events', { values: value })).toBe(expected)
    })

    it('should build the feed of a group', () => {
      const value = {
        username: 'bobina',
        groupId: '66003',
        slug: 'Russia_Goes_Clubbing_Weekly_Radioshow',
      }
      const expected =
        'https://promodj.com/bobina/groups/66003/Russia_Goes_Clubbing_Weekly_Radioshow/rss.xml'

      expect(promodj.getFeedUrl('group', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed at podcast.xml and at podcast_alt.xml', () => {
      const value = { username: 'dj.someartist' }
      const expected: FeedSpellings = {
        uri: [
          'https://promodj.com/dj.someartist/podcast.xml',
          'https://promodj.com/dj.someartist/podcast_alt.xml',
        ],
        hint: { key: 'promodj:podcast' },
      }

      expect(promodj.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })

    it('should return the blog feed in its one spelling', () => {
      const value = { username: 'dj.someartist' }
      const expected: FeedEntry = {
        uri: 'https://promodj.com/dj.someartist/blog.xml',
        hint: { key: 'promodj:blog' },
      }

      expect(promodj.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(promodj, [value, expected], false)
    })

    it('should keep a content feed, which is no alias of the podcast', () => {
      const value = 'https://promodj.com/dj.someartist/rss.xml'

      expect(promodj.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://promodj.com/dj.someartist'

      expect(promodj.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(promodj, [value, expected], true)
      })
    })
  })
})
