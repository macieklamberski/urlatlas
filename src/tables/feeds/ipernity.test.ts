import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { ipernity } from './ipernity.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.ipernity.com/feed/doc?user_id=alice', { key: 'ipernity:photos', format: 'atom' }],
  [
    'https://www.ipernity.com/feed/doc?user_id=alice&format=rss',
    { key: 'ipernity:photos', format: 'rss' },
  ],
  ['https://www.ipernity.com/feed/doc?group_id=30497', { key: 'ipernity:group', format: 'atom' }],
  [
    'https://www.ipernity.com/feed/doc?group_id=30497&format=rss',
    { key: 'ipernity:group', format: 'rss' },
  ],
  ['https://www.ipernity.com/feed/doc?album_id=78445', { key: 'ipernity:album', format: 'atom' }],
  [
    'https://www.ipernity.com/feed/doc?album_id=78445&format=rss',
    { key: 'ipernity:album', format: 'rss' },
  ],
  [
    'https://www.ipernity.com/feed/topic?group_id=30497',
    { key: 'ipernity:group-topics', format: 'atom' },
  ],
  [
    'https://www.ipernity.com/feed/topic?group_id=30497&format=rss',
    { key: 'ipernity:group-topics', format: 'rss' },
  ],
  [
    'https://www.ipernity.com/feed/post?user_id=alice',
    { key: 'ipernity:articles', format: 'atom' },
  ],
  [
    'https://www.ipernity.com/feed/post?user_id=alice&format=rss',
    { key: 'ipernity:articles', format: 'rss' },
  ],
  [
    'https://www.ipernity.com/feed/comments?doc_id=12',
    { key: 'ipernity:photo-comments', format: 'atom' },
  ],
  [
    'https://www.ipernity.com/feed/comments?doc_id=12&format=rss',
    { key: 'ipernity:photo-comments', format: 'rss' },
  ],
  [
    'https://www.ipernity.com/feed/comments?post_id=12',
    { key: 'ipernity:article-comments', format: 'atom' },
  ],
  [
    'https://www.ipernity.com/feed/comments?post_id=12&format=rss',
    { key: 'ipernity:article-comments', format: 'rss' },
  ],
  [
    'https://www.ipernity.com/feed/comments?topic_id=12',
    { key: 'ipernity:topic-comments', format: 'atom' },
  ],
  [
    'https://www.ipernity.com/feed/comments?topic_id=12&format=rss',
    { key: 'ipernity:topic-comments', format: 'rss' },
  ],
  ['https://www.ipernity.com/feed/doc', { key: 'ipernity:all-photos', format: 'atom' }],
  ['https://www.ipernity.com/feed/doc?format=rss', { key: 'ipernity:all-photos', format: 'rss' }],
  ['https://www.ipernity.com/feed/post', { key: 'ipernity:all-articles', format: 'atom' }],
  [
    'https://www.ipernity.com/feed/post?format=rss',
    { key: 'ipernity:all-articles', format: 'rss' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://ipernity.com/feed/doc?user_id=alice', { key: 'ipernity:photos', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.ipernity.com/feed/doc?user_id=alice&format=atom',
    'https://www.ipernity.com/feed/doc?user_id=alice',
  ],
  [
    'https://api.ipernity.com/feed/doc?user_id=alice',
    'https://www.ipernity.com/feed/doc?user_id=alice',
  ],
  [
    'https://api.ipernity.com/feed/doc?user_id=alice&format=atom',
    'https://www.ipernity.com/feed/doc?user_id=alice',
  ],
  [
    'https://api.ipernity.com/feed/doc?user_id=alice&format=rss',
    'https://www.ipernity.com/feed/doc?user_id=alice&format=rss',
  ],
  [
    'https://www.ipernity.com/feed/doc?group_id=30497&format=atom',
    'https://www.ipernity.com/feed/doc?group_id=30497',
  ],
  [
    'https://api.ipernity.com/feed/doc?group_id=30497',
    'https://www.ipernity.com/feed/doc?group_id=30497',
  ],
  [
    'https://api.ipernity.com/feed/doc?group_id=30497&format=atom',
    'https://www.ipernity.com/feed/doc?group_id=30497',
  ],
  [
    'https://api.ipernity.com/feed/doc?group_id=30497&format=rss',
    'https://www.ipernity.com/feed/doc?group_id=30497&format=rss',
  ],
  [
    'https://www.ipernity.com/feed/doc?album_id=78445&format=atom',
    'https://www.ipernity.com/feed/doc?album_id=78445',
  ],
  [
    'https://api.ipernity.com/feed/doc?album_id=78445',
    'https://www.ipernity.com/feed/doc?album_id=78445',
  ],
  [
    'https://api.ipernity.com/feed/doc?album_id=78445&format=atom',
    'https://www.ipernity.com/feed/doc?album_id=78445',
  ],
  [
    'https://api.ipernity.com/feed/doc?album_id=78445&format=rss',
    'https://www.ipernity.com/feed/doc?album_id=78445&format=rss',
  ],
  [
    'https://www.ipernity.com/feed/topic?group_id=30497&format=atom',
    'https://www.ipernity.com/feed/topic?group_id=30497',
  ],
  [
    'https://api.ipernity.com/feed/topic?group_id=30497',
    'https://www.ipernity.com/feed/topic?group_id=30497',
  ],
  [
    'https://api.ipernity.com/feed/topic?group_id=30497&format=atom',
    'https://www.ipernity.com/feed/topic?group_id=30497',
  ],
  [
    'https://api.ipernity.com/feed/topic?group_id=30497&format=rss',
    'https://www.ipernity.com/feed/topic?group_id=30497&format=rss',
  ],
  [
    'https://www.ipernity.com/feed/post?user_id=alice&format=atom',
    'https://www.ipernity.com/feed/post?user_id=alice',
  ],
  [
    'https://api.ipernity.com/feed/post?user_id=alice',
    'https://www.ipernity.com/feed/post?user_id=alice',
  ],
  [
    'https://api.ipernity.com/feed/post?user_id=alice&format=atom',
    'https://www.ipernity.com/feed/post?user_id=alice',
  ],
  [
    'https://api.ipernity.com/feed/post?user_id=alice&format=rss',
    'https://www.ipernity.com/feed/post?user_id=alice&format=rss',
  ],
  [
    'https://www.ipernity.com/feed/comments?doc_id=12&format=atom',
    'https://www.ipernity.com/feed/comments?doc_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?doc_id=12',
    'https://www.ipernity.com/feed/comments?doc_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?doc_id=12&format=atom',
    'https://www.ipernity.com/feed/comments?doc_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?doc_id=12&format=rss',
    'https://www.ipernity.com/feed/comments?doc_id=12&format=rss',
  ],
  [
    'https://www.ipernity.com/feed/comments?post_id=12&format=atom',
    'https://www.ipernity.com/feed/comments?post_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?post_id=12',
    'https://www.ipernity.com/feed/comments?post_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?post_id=12&format=atom',
    'https://www.ipernity.com/feed/comments?post_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?post_id=12&format=rss',
    'https://www.ipernity.com/feed/comments?post_id=12&format=rss',
  ],
  [
    'https://www.ipernity.com/feed/comments?topic_id=12&format=atom',
    'https://www.ipernity.com/feed/comments?topic_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?topic_id=12',
    'https://www.ipernity.com/feed/comments?topic_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?topic_id=12&format=atom',
    'https://www.ipernity.com/feed/comments?topic_id=12',
  ],
  [
    'https://api.ipernity.com/feed/comments?topic_id=12&format=rss',
    'https://www.ipernity.com/feed/comments?topic_id=12&format=rss',
  ],
  ['https://www.ipernity.com/feed/doc?format=atom', 'https://www.ipernity.com/feed/doc'],
  ['https://api.ipernity.com/feed/doc', 'https://www.ipernity.com/feed/doc'],
  ['https://api.ipernity.com/feed/doc?format=atom', 'https://www.ipernity.com/feed/doc'],
  ['https://api.ipernity.com/feed/doc?format=rss', 'https://www.ipernity.com/feed/doc?format=rss'],
  ['https://www.ipernity.com/feed/post?format=atom', 'https://www.ipernity.com/feed/post'],
  ['https://api.ipernity.com/feed/post', 'https://www.ipernity.com/feed/post'],
  ['https://api.ipernity.com/feed/post?format=atom', 'https://www.ipernity.com/feed/post'],
  [
    'https://api.ipernity.com/feed/post?format=rss',
    'https://www.ipernity.com/feed/post?format=rss',
  ],
  [
    'https://www.ipernity.com/feed/doc?user_id=alice&only=photo',
    'https://www.ipernity.com/feed/doc?user_id=alice&only=photo',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://ipernity.com/feed/doc?user_id=alice',
    'https://www.ipernity.com/feed/doc?user_id=alice',
  ],
]

const feedLeftAloneUrls: Array<string> = [
  'https://www.ipernity.com/home/alice',
  'https://www.ipernity.com/feed/comments',
  'https://www.ipernity.com/feed/comments?doc_id=example',
  'https://example.com/feed/doc?user_id=alice',
]

describe('ipernity', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ipernity, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(ipernity.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(ipernity, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of the photos of a user', () => {
      const value = {
        scheme: 'https',
        user: 'alice',
      }
      const expected = 'https://www.ipernity.com/feed/doc?user_id=alice&format=rss'

      expect(ipernity.getFeedUrl('photos', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of the photos of a group', () => {
      const value = {
        scheme: 'https',
        group: '30497',
      }
      const expected = 'https://www.ipernity.com/feed/doc?group_id=30497&format=rss'

      expect(ipernity.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of an album', () => {
      const value = {
        scheme: 'https',
        albumId: '78445',
      }
      const expected = 'https://www.ipernity.com/feed/doc?album_id=78445&format=rss'

      expect(ipernity.getFeedUrl('album', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of the topics of a group', () => {
      const value = {
        scheme: 'https',
        group: '30497',
      }
      const expected = 'https://www.ipernity.com/feed/topic?group_id=30497&format=rss'

      expect(ipernity.getFeedUrl('group-topics', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of the articles of a user', () => {
      const value = {
        scheme: 'https',
        user: 'alice',
      }
      const expected = 'https://www.ipernity.com/feed/post?user_id=alice&format=rss'

      expect(ipernity.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of the comments on a photo', () => {
      const value = {
        scheme: 'https',
        photoId: '12',
      }
      const expected = 'https://www.ipernity.com/feed/comments?doc_id=12&format=rss'

      expect(ipernity.getFeedUrl('photo-comments', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of the comments on an article', () => {
      const value = {
        scheme: 'https',
        articleId: '12',
      }
      const expected = 'https://www.ipernity.com/feed/comments?post_id=12&format=rss'

      expect(ipernity.getFeedUrl('article-comments', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of the comments on a topic', () => {
      const value = {
        scheme: 'https',
        topicId: '12',
      }
      const expected = 'https://www.ipernity.com/feed/comments?topic_id=12&format=rss'

      expect(ipernity.getFeedUrl('topic-comments', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of the photos of everyone', () => {
      const value = { scheme: 'https' }
      const expected = 'https://www.ipernity.com/feed/doc?format=rss'

      expect(ipernity.getFeedUrl('all-photos', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of the articles of everyone', () => {
      const value = { scheme: 'https' }
      const expected = 'https://www.ipernity.com/feed/post?format=rss'

      expect(ipernity.getFeedUrl('all-articles', { values: value })).toBe(expected)
    })

    it('should build the Atom feed of the photos of a user', () => {
      const value = {
        scheme: 'https',
        user: 'alice',
      }
      const expected = 'https://www.ipernity.com/feed/doc?user_id=alice'

      expect(ipernity.getFeedUrl('photos', { values: value, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(ipernity, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(ipernity.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as %s', (value, expected) => {
        expectMainFeedUrl(ipernity, [value, expected], true)
      })
    })
  })
})
