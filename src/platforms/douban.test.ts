import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
    'https://www.douban.com/feed/subject/1092183/reviews',
  ],
  ['http://www.douban.com/feed/review/best', 'https://www.douban.com/feed/review/best'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://douban.com/feed/subject/1112696/reviews',
    'https://www.douban.com/feed/subject/1112696/reviews',
  ],
  ['http://douban.com/feed/review/movie_new', 'https://www.douban.com/feed/review/movie_new'],
]

const feedUnchangedValues: Array<string> = [
  'https://book.douban.com/feed/review/book',
  'https://movie.douban.com/subject/1092183/',
]

const pageCases: Array<PageCase> = [
  [
    'https://www.douban.com/people/alice/',
    'user',
    { host: 'www.douban.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://movie.douban.com/subject/1292052/',
    'subject',
    { host: 'movie.douban.com', subjectId: '1292052', scheme: 'https' },
  ],
  [
    'https://book.douban.com/subject/1/',
    'subject',
    { host: 'book.douban.com', subjectId: '1', scheme: 'https' },
  ],
  ['https://www.douban.com/', 'home', { host: 'www.douban.com', scheme: 'https' }],
  ['https://douban.com/', 'home', { host: 'douban.com', scheme: 'https' }],
  ['https://book.douban.com/', 'home', { host: 'book.douban.com', scheme: 'https' }],
  ['https://movie.douban.com/', 'home', { host: 'movie.douban.com', scheme: 'https' }],
  ['https://music.douban.com/', 'home', { host: 'music.douban.com', scheme: 'https' }],
  [
    'https://book.douban.com/subject/1084336/',
    'subject',
    { host: 'book.douban.com', subjectId: '1084336', scheme: 'https' },
  ],
  [
    'https://movie.douban.com/people/alice/',
    'user',
    { host: 'movie.douban.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://movie.douban.com/subject/36873464/',
    'subject',
    { host: 'movie.douban.com', subjectId: '36873464', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.douban.com/People/alice/',
    'user',
    { host: 'www.douban.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://book.douban.com/Subject/1084336/',
    'subject',
    { host: 'book.douban.com', subjectId: '1084336', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://book.douban.com/subject/1084336abc/',
  'https://www.douban.com/group/',
  'https://example.com/people/alice/',
  'https://accounts.douban.com/',
  'https://api.douban.com/people/alice/',
  'https://a.movie.douban.com/subject/1292052/',
  'https://example.com',
  'https://example.com/',
  'https://www.douban.com/group/explore',
  'not-a-url',
]

const feedMainUrls = [
  'https://www.douban.com/feed/people/alicebean/interests',
  'https://www.douban.com/feed/subject/1092183/reviews',
  'https://www.douban.com/feed/review/book',
]

describe('douban', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = douban.feeds.readUrl(value)

      expect(douban.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.douban.com/people/alicebean/'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subject page', () => {
      const value = 'https://movie.douban.com/subject/1092183/'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://www.douban.com/'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path without a kind', () => {
      const value = 'https://www.douban.com/feed/people/alicebean'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed of a kind no row lists', () => {
      const value = 'https://www.douban.com/feed/people/alicebean/photos'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a review category no row lists', () => {
      const value = 'https://www.douban.com/feed/review/game'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subject feed path without reviews', () => {
      const value = 'https://www.douban.com/feed/subject/1092183'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed on a section host', () => {
      const value = 'https://book.douban.com/feed/people/alicebean/interests'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed on a section host', () => {
      const value = 'https://book.douban.com/feed/review/book'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subject feed on the mobile host', () => {
      const value = 'https://m.douban.com/feed/subject/1092183/reviews'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a service host', () => {
      const value = 'https://accounts.douban.com/feed/review/book'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/feed/people/alicebean/notes'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a subject feed of an id that is not digits', () => {
      const value = 'https://www.douban.com/feed/subject/the-hobbit/reviews'

      expect(douban.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(douban.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the interests feed of a user', () => {
      const value = { username: 'alicebean' }
      const expected = 'https://www.douban.com/feed/people/alicebean/interests'

      expect(douban.feeds.getFeedUrl('interests', { values: value })).toBe(expected)
    })

    it('should build the reviews feed of a user', () => {
      const value = { username: '12345678' }
      const expected = 'https://www.douban.com/feed/people/12345678/reviews'

      expect(douban.feeds.getFeedUrl('reviews', { values: value })).toBe(expected)
    })

    it('should build the notes feed of a user', () => {
      const value = { username: 'alicebean' }
      const expected = 'https://www.douban.com/feed/people/alicebean/notes'

      expect(douban.feeds.getFeedUrl('notes', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII username', () => {
      const value = { username: '爱丽丝' }
      const expected = 'https://www.douban.com/feed/people/%E7%88%B1%E4%B8%BD%E4%B8%9D/notes'

      expect(douban.feeds.getFeedUrl('notes', { values: value })).toBe(expected)
    })

    it('should return undefined for the notes feed without a username', () => {
      const value = {}

      expect(douban.feeds.getFeedUrl('notes', { values: value })).toBeUndefined()
    })

    it('should build the reviews feed of a subject', () => {
      const value = { subjectId: '1092183' }
      const expected = 'https://www.douban.com/feed/subject/1092183/reviews'

      expect(douban.feeds.getFeedUrl('subject-reviews', { values: value })).toBe(expected)
    })

    it('should return undefined for the subject reviews feed without a subject', () => {
      const value = {}

      expect(douban.feeds.getFeedUrl('subject-reviews', { values: value })).toBeUndefined()
    })

    it('should build the book reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/book'

      expect(douban.feeds.getFeedUrl('book-reviews')).toBe(expected)
    })

    it('should build the movie reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/movie'

      expect(douban.feeds.getFeedUrl('movie-reviews')).toBe(expected)
    })

    it('should build the music reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/music'

      expect(douban.feeds.getFeedUrl('music-reviews')).toBe(expected)
    })

    it('should build the drama reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/drama'

      expect(douban.feeds.getFeedUrl('drama-reviews')).toBe(expected)
    })

    it('should build the new movie reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/movie_new'

      expect(douban.feeds.getFeedUrl('new-movie-reviews')).toBe(expected)
    })

    it('should build the popular reviews feed', () => {
      const expected = 'https://www.douban.com/feed/review/best'

      expect(douban.feeds.getFeedUrl('popular-reviews')).toBe(expected)
    })

    it('should return undefined for the subject reviews feed of an id that is not digits', () => {
      const value = { subjectId: 'the-hobbit' }

      expect(douban.feeds.getFeedUrl('subject-reviews', { values: value })).toBeUndefined()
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

      expect(douban.feeds.getFeedSpellings('subject-reviews', { values: value })).toEqual(expected)
    })

    it('should return the interests feed alone', () => {
      const value = { username: 'alicebean' }
      const expected: FeedEntry = {
        uri: 'https://www.douban.com/feed/people/alicebean/interests',
        hint: { key: 'douban:interests' },
      }

      expect(douban.feeds.getFeedSpellings('interests', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = douban.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [douban])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = douban.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [douban])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [douban])).toBeUndefined()
    })

    it('should return undefined for a section host subject feed of an id that is not digits', () => {
      const value = 'https://book.douban.com/feed/subject/the-hobbit/reviews'

      expect(getMainFeedUrl(value, [douban])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [douban])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = douban.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(douban.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word', () => {
      const value = 'https://www.douban.com/People/alice/'
      const page = douban.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
      expect(page?.values).toEqual({ host: 'www.douban.com', username: 'alice', scheme: 'https' })
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = douban.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
