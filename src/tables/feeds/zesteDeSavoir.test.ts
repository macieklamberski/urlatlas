import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { zesteDeSavoir } from './zesteDeSavoir.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://zestedesavoir.com/forums/flux/sujets/rss/',
    { key: 'zeste-de-savoir:topics', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/sujets/atom/',
    { key: 'zeste-de-savoir:topics', format: 'atom' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/messages/rss/',
    { key: 'zeste-de-savoir:posts', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/messages/atom/',
    { key: 'zeste-de-savoir:posts', format: 'atom' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/sujets/rss/?tag=48',
    { key: 'zeste-de-savoir:tag-topics', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/sujets/atom/?tag=48',
    { key: 'zeste-de-savoir:tag-topics', format: 'atom' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/messages/rss/?tag=48',
    { key: 'zeste-de-savoir:tag-posts', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/messages/atom/?tag=48',
    { key: 'zeste-de-savoir:tag-posts', format: 'atom' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/sujets/rss/?forum=16',
    { key: 'zeste-de-savoir:forum-topics', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/sujets/atom/?forum=16',
    { key: 'zeste-de-savoir:forum-topics', format: 'atom' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/messages/rss/?forum=16',
    { key: 'zeste-de-savoir:forum-posts', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/forums/flux/messages/atom/?forum=16',
    { key: 'zeste-de-savoir:forum-posts', format: 'atom' },
  ],
  [
    'https://zestedesavoir.com/articles/flux/rss/',
    { key: 'zeste-de-savoir:articles', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/articles/flux/atom/',
    { key: 'zeste-de-savoir:articles', format: 'atom' },
  ],
  [
    'https://zestedesavoir.com/tutoriels/flux/rss/',
    { key: 'zeste-de-savoir:tutorials', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/tutoriels/flux/atom/',
    { key: 'zeste-de-savoir:tutorials', format: 'atom' },
  ],
  [
    'https://zestedesavoir.com/billets/flux/rss/',
    { key: 'zeste-de-savoir:opinions', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/billets/flux/atom/',
    { key: 'zeste-de-savoir:opinions', format: 'atom' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.zestedesavoir.com/articles/flux/rss/',
    { key: 'zeste-de-savoir:articles', format: 'rss' },
  ],
  [
    'https://zestedesavoir.com/articles/flux/rss',
    { key: 'zeste-de-savoir:articles', format: 'rss' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://zestedesavoir.com/articles/flux/rss/', 'http://zestedesavoir.com/articles/flux/rss/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.zestedesavoir.com/articles/flux/rss/',
    'https://zestedesavoir.com/articles/flux/rss/',
  ],
  [
    'https://zestedesavoir.com/forums/flux/sujets/atom?tag=48',
    'https://zestedesavoir.com/forums/flux/sujets/atom/?tag=48',
  ],
]

const feedLeftAloneUrls: Array<string> = [
  'https://zestedesavoir.com/articles/',
  'https://zestedesavoir.com/forums/sujets/tag/python/',
  'https://zestedesavoir.com/bibliotheque/flux/rss/',
  'https://example.com/articles/flux/rss/',
]

describe('zesteDeSavoir', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(zesteDeSavoir, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(zesteDeSavoir.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(zesteDeSavoir, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of new topics', () => {
      const value = { scheme: 'https' }
      const expected = 'https://zestedesavoir.com/forums/flux/sujets/rss/'

      expect(zesteDeSavoir.getFeedUrl('topics', { values: value })).toBe(expected)
    })

    it('should build the feed of new posts', () => {
      const value = { scheme: 'https' }
      const expected = 'https://zestedesavoir.com/forums/flux/messages/rss/'

      expect(zesteDeSavoir.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the topics feed of a tag', () => {
      const value = {
        scheme: 'https',
        tagId: '48',
      }
      const expected = 'https://zestedesavoir.com/forums/flux/sujets/rss/?tag=48'

      expect(zesteDeSavoir.getFeedUrl('tag-topics', { values: value })).toBe(expected)
    })

    it('should build the posts feed of a tag', () => {
      const value = {
        scheme: 'https',
        tagId: '48',
      }
      const expected = 'https://zestedesavoir.com/forums/flux/messages/rss/?tag=48'

      expect(zesteDeSavoir.getFeedUrl('tag-posts', { values: value })).toBe(expected)
    })

    it('should build the topics feed of a forum', () => {
      const value = {
        scheme: 'https',
        forumId: '16',
      }
      const expected = 'https://zestedesavoir.com/forums/flux/sujets/rss/?forum=16'

      expect(zesteDeSavoir.getFeedUrl('forum-topics', { values: value })).toBe(expected)
    })

    it('should build the posts feed of a forum', () => {
      const value = {
        scheme: 'https',
        forumId: '16',
      }
      const expected = 'https://zestedesavoir.com/forums/flux/messages/rss/?forum=16'

      expect(zesteDeSavoir.getFeedUrl('forum-posts', { values: value })).toBe(expected)
    })

    it('should build the feed of articles', () => {
      const value = { scheme: 'https' }
      const expected = 'https://zestedesavoir.com/articles/flux/rss/'

      expect(zesteDeSavoir.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the feed of tutorials', () => {
      const value = { scheme: 'https' }
      const expected = 'https://zestedesavoir.com/tutoriels/flux/rss/'

      expect(zesteDeSavoir.getFeedUrl('tutorials', { values: value })).toBe(expected)
    })

    it('should build the feed of opinions', () => {
      const value = { scheme: 'https' }
      const expected = 'https://zestedesavoir.com/billets/flux/rss/'

      expect(zesteDeSavoir.getFeedUrl('opinions', { values: value })).toBe(expected)
    })

    it('should build the Atom feed of articles', () => {
      const value = { scheme: 'https' }
      const expected = 'https://zestedesavoir.com/articles/flux/atom/'

      expect(zesteDeSavoir.getFeedUrl('articles', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build nothing for a tag given by its name', () => {
      const value = {
        scheme: 'https',
        tagId: 'python',
      }

      expect(zesteDeSavoir.getFeedUrl('tag-topics', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(zesteDeSavoir, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(zesteDeSavoir.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as %s', (value, expected) => {
        expectMainFeedUrl(zesteDeSavoir, [value, expected], true)
      })
    })
  })
})
