import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { douban } from './douban.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.douban.com/feed/people/alicebean/interests', { key: 'douban:interests' }],
  ['https://www.douban.com/feed/people/12345678/reviews', { key: 'douban:reviews' }],
  ['https://www.douban.com/feed/people/alicebean/notes', { key: 'douban:notes' }],
  ['https://www.douban.com/feed/subject/1092183/reviews', { key: 'douban:subject-reviews' }],
  ['https://book.douban.com/feed/subject/1084336/reviews', { key: 'douban:subject-reviews' }],
  ['https://movie.douban.com/feed/subject/1092183/reviews', { key: 'douban:subject-reviews' }],
  ['https://music.douban.com/feed/subject/1401853/reviews', { key: 'douban:subject-reviews' }],
  ['https://www.douban.com/feed/review/book', { key: 'douban:book-reviews' }],
  ['https://www.douban.com/feed/review/movie', { key: 'douban:movie-reviews' }],
  ['https://www.douban.com/feed/review/music', { key: 'douban:music-reviews' }],
  ['https://www.douban.com/feed/review/drama', { key: 'douban:drama-reviews' }],
  ['https://www.douban.com/feed/review/movie_new', { key: 'douban:new-movie-reviews' }],
  ['https://www.douban.com/feed/review/best', { key: 'douban:popular-reviews' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://douban.com/feed/subject/1112696/reviews', { key: 'douban:subject-reviews' }],
  ['http://douban.com/feed/review/movie_new', { key: 'douban:new-movie-reviews' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://book.douban.com/feed/subject/1084336/reviews',
    'https://www.douban.com/feed/subject/1084336/reviews',
  ],
  [
    'https://movie.douban.com/feed/subject/1092183/reviews',
    'https://www.douban.com/feed/subject/1092183/reviews',
  ],
  [
    'https://music.douban.com/feed/subject/1401853/reviews',
    'https://www.douban.com/feed/subject/1401853/reviews',
  ],
  [
    'http://movie.douban.com/feed/subject/1092183/reviews',
    'http://www.douban.com/feed/subject/1092183/reviews',
  ],
  ['http://www.douban.com/feed/review/best', 'http://www.douban.com/feed/review/best'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://douban.com/feed/subject/1112696/reviews',
    'https://www.douban.com/feed/subject/1112696/reviews',
  ],
  ['http://douban.com/feed/review/movie_new', 'http://www.douban.com/feed/review/movie_new'],
]

const feedUnchangedValues: Array<string> = [
  'https://book.douban.com/feed/review/book',
  'https://movie.douban.com/subject/1092183/',
]

describe('douban', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(douban, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.douban.com/people/alicebean/'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subject page', () => {
      const value = 'https://movie.douban.com/subject/1092183/'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://www.douban.com/'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path without a kind', () => {
      const value = 'https://www.douban.com/feed/people/alicebean'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed of a kind no row lists', () => {
      const value = 'https://www.douban.com/feed/people/alicebean/photos'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a review category no row lists', () => {
      const value = 'https://www.douban.com/feed/review/game'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subject feed path without reviews', () => {
      const value = 'https://www.douban.com/feed/subject/1092183'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed on a section host', () => {
      const value = 'https://book.douban.com/feed/people/alicebean/interests'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed on a section host', () => {
      const value = 'https://book.douban.com/feed/review/book'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subject feed on the mobile host', () => {
      const value = 'https://m.douban.com/feed/subject/1092183/reviews'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a service host', () => {
      const value = 'https://accounts.douban.com/feed/review/book'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/feed/people/alicebean/notes'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subject feed of an id that is not digits', () => {
      const value = 'https://www.douban.com/feed/subject/the-hobbit/reviews'

      expect(douban.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(douban, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the interests feed of a user', () => {
      const value = { username: 'alicebean' }
      const expected = 'https://www.douban.com/feed/people/alicebean/interests'

      expect(douban.getFeedUrl('interests', { values: value })).toBe(expected)
    })

    it('should build the reviews feed of a user', () => {
      const value = { username: '12345678' }
      const expected = 'https://www.douban.com/feed/people/12345678/reviews'

      expect(douban.getFeedUrl('reviews', { values: value })).toBe(expected)
    })

    it('should build the notes feed of a user', () => {
      const value = { username: 'alicebean' }
      const expected = 'https://www.douban.com/feed/people/alicebean/notes'

      expect(douban.getFeedUrl('notes', { values: value })).toBe(expected)
    })

    it('should build the reviews feed of a subject', () => {
      const value = { subjectId: '1092183' }
      const expected = 'https://www.douban.com/feed/subject/1092183/reviews'

      expect(douban.getFeedUrl('subject-reviews', { values: value })).toBe(expected)
    })

    it('should build the book reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/book'

      expect(douban.getFeedUrl('book-reviews')).toBe(expected)
    })

    it('should build the movie reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/movie'

      expect(douban.getFeedUrl('movie-reviews')).toBe(expected)
    })

    it('should build the music reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/music'

      expect(douban.getFeedUrl('music-reviews')).toBe(expected)
    })

    it('should build the drama reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/drama'

      expect(douban.getFeedUrl('drama-reviews')).toBe(expected)
    })

    it('should build the new movie reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/movie_new'

      expect(douban.getFeedUrl('new-movie-reviews')).toBe(expected)
    })

    it('should build the popular reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/best'

      expect(douban.getFeedUrl('popular-reviews')).toBe(expected)
    })

    it('should return undefined for the subject reviews feed of an id that is not digits', () => {
      const value = { subjectId: 'the-hobbit' }

      expect(douban.getFeedUrl('subject-reviews', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the subject reviews feed on www and on each section host', () => {
      const value = { subjectId: '1092183' }
      const expected: FeedSpellings = {
        uri: [
          'https://www.douban.com/feed/subject/1092183/reviews',
          'https://book.douban.com/feed/subject/1092183/reviews',
          'https://movie.douban.com/feed/subject/1092183/reviews',
          'https://music.douban.com/feed/subject/1092183/reviews',
        ],
        hint: { key: 'douban:subject-reviews' },
      }

      expect(douban.getFeedSpellings('subject-reviews', { values: value })).toEqual(expected)
    })

    it('should return the interests feed alone', () => {
      const value = { username: 'alicebean' }
      const expected: FeedEntry = {
        uri: 'https://www.douban.com/feed/people/alicebean/interests',
        hint: { key: 'douban:interests' },
      }

      expect(douban.getFeedSpellings('interests', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(douban, [value, expected], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(douban.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a section host subject feed of an id that is not digits', () => {
      const value = 'https://book.douban.com/feed/subject/the-hobbit/reviews'

      expect(douban.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(douban, [value, expected], true)
      })
    })
  })
})
