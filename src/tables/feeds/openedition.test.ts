import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { openedition } from './openedition.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://journals.openedition.org/example/backend?format=rssdocuments',
    { key: 'openedition:documents' },
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments',
    { key: 'openedition:documents' },
  ],
  [
    'http://journals.openedition.org/example/backend.html?format=rssdocuments',
    { key: 'openedition:documents' },
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssdocuments',
    { key: 'openedition:documents' },
  ],
  [
    'https://journals.openedition.org/example/backend?format=rssdocuments&identity=12345',
    { key: 'openedition:entity' },
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments&identity=12345',
    { key: 'openedition:entity' },
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssdocuments&identity=12345',
    { key: 'openedition:entity' },
  ],
  [
    'https://journals.openedition.org/example/backend?descriptionlength=800&format=rssdocuments&getreviews=1&idcontainer=12345',
    { key: 'openedition:index-entry' },
  ],
  [
    'https://journals.openedition.org/example/backend?class=noticesbiblios&descriptionlength=800&format=rssdocuments&idcontainer=12345',
    { key: 'openedition:index-entry' },
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments&idcontainer=12345',
    { key: 'openedition:index-entry' },
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssdocuments&idcontainer=12345',
    { key: 'openedition:index-entry' },
  ],
  [
    'https://journals.openedition.org/example/backend?format=rssnumeros',
    { key: 'openedition:issues' },
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssnumeros',
    { key: 'openedition:issues' },
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssnumeros',
    { key: 'openedition:issues' },
  ],
  [
    'https://journals.openedition.org/example/backend?format=rssdocuments&type=review',
    { key: 'openedition:reviews' },
  ],
  [
    'http://journals.openedition.org/example/backend?type=review&format=rssdocuments',
    { key: 'openedition:reviews' },
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments&type=review',
    { key: 'openedition:reviews' },
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssdocuments&type=review',
    { key: 'openedition:reviews' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://journals.openedition.org/example/backend?descriptionlength=800&format=rssdocuments&getreviews=1&idcontainer=12345',
    'https://journals.openedition.org/example/backend?format=rssdocuments&idcontainer=12345&descriptionlength=800&getreviews=1',
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments',
    'https://journals.openedition.org/example/backend?format=rssdocuments',
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssdocuments',
    'https://journals.openedition.org/example/backend?format=rssdocuments',
  ],
  [
    'http://journals.openedition.org/example/backend?format=rssdocuments',
    'http://journals.openedition.org/example/backend?format=rssdocuments',
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments&descriptionlength=800',
    'https://journals.openedition.org/example/backend?format=rssdocuments&descriptionlength=800',
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments&identity=12345',
    'https://journals.openedition.org/example/backend?format=rssdocuments&identity=12345',
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssdocuments&identity=12345',
    'https://journals.openedition.org/example/backend?format=rssdocuments&identity=12345',
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments&idcontainer=12345',
    'https://journals.openedition.org/example/backend?format=rssdocuments&idcontainer=12345',
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssdocuments&idcontainer=12345',
    'https://journals.openedition.org/example/backend?format=rssdocuments&idcontainer=12345',
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssnumeros',
    'https://journals.openedition.org/example/backend?format=rssnumeros',
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssnumeros',
    'https://journals.openedition.org/example/backend?format=rssnumeros',
  ],
  [
    'https://journals.openedition.org/example/backend.html?format=rssdocuments&type=review',
    'https://journals.openedition.org/example/backend?format=rssdocuments&type=review',
  ],
  [
    'https://journals.openedition.org/example/?page=backend&format=rssdocuments&type=review',
    'https://journals.openedition.org/example/backend?format=rssdocuments&type=review',
  ],
  [
    'http://journals.openedition.org/example/backend?type=review&format=rssdocuments',
    'http://journals.openedition.org/example/backend?format=rssdocuments&type=review',
  ],
]

const feedMainUrls = [
  'https://journals.openedition.org/example/backend?format=rssdocuments',
  'https://journals.openedition.org/example/backend?format=rssdocuments&identity=12345',
  'https://journals.openedition.org/example/backend?format=rssnumeros',
  'https://journals.openedition.org/example/backend?format=rssdocuments&type=review',
]

const feedLeftAloneUrls = [
  'https://journals.openedition.org/example/',
  'https://books.openedition.org/example/backend/?format=rss',
]

describe('openedition', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(openedition, [value, expected], false)
    })

    it('should return undefined for a journal home', () => {
      const value = 'https://journals.openedition.org/example/'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed list page of a journal', () => {
      const value = 'https://journals.openedition.org/example/?page=backend'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the backend path without a format', () => {
      const value = 'https://journals.openedition.org/example/backend'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a format no row lists', () => {
      const value = 'https://journals.openedition.org/example/backend?format=rssbreves'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a documents feed of a type other than review', () => {
      const value =
        'https://journals.openedition.org/example/backend?format=rssdocuments&type=article'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the journal', () => {
      const value = 'https://journals.openedition.org/feed.php/backend?format=rssdocuments'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of the portal', () => {
      const value = 'https://journals.openedition.org/?page=backend&format=rssarticles'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of another OpenEdition host', () => {
      const value = 'https://books.openedition.org/example/backend/?format=rss'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/example/backend?format=rssdocuments'

      expect(openedition.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the documents feed of a journal', () => {
      const value = { journal: 'example' }
      const expected = 'https://journals.openedition.org/example/backend?format=rssdocuments'

      expect(openedition.getFeedUrl('documents', { values: value })).toBe(expected)
    })

    it('should build the issues feed of a journal', () => {
      const value = { journal: 'example' }
      const expected = 'https://journals.openedition.org/example/backend?format=rssnumeros'

      expect(openedition.getFeedUrl('issues', { values: value })).toBe(expected)
    })

    it('should build the reviews feed of a journal', () => {
      const value = { journal: 'example' }
      const expected =
        'https://journals.openedition.org/example/backend?format=rssdocuments&type=review'

      expect(openedition.getFeedUrl('reviews', { values: value })).toBe(expected)
    })

    it('should build the documents feed of one entity', () => {
      const value = {
        journal: 'example',
        entity: '12345',
      }
      const expected =
        'https://journals.openedition.org/example/backend?format=rssdocuments&identity=12345'

      expect(openedition.getFeedUrl('entity', { values: value })).toBe(expected)
    })

    it('should build the documents feed of one index entry', () => {
      const value = {
        journal: 'example',
        entry: '12345',
      }
      const expected =
        'https://journals.openedition.org/example/backend?format=rssdocuments&idcontainer=12345'

      expect(openedition.getFeedUrl('index-entry', { values: value })).toBe(expected)
    })

    it('should return undefined for the documents feed of a file in place of the journal', () => {
      const value = { journal: 'feed.php' }

      expect(openedition.getFeedUrl('documents', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the documents feed at backend, backend.html and the journal home', () => {
      const value = { journal: 'example' }
      const expected: FeedSpellings = {
        uri: [
          'https://journals.openedition.org/example/backend?format=rssdocuments',
          'https://journals.openedition.org/example/backend.html?format=rssdocuments',
          'https://journals.openedition.org/example/?page=backend&format=rssdocuments',
        ],
        hint: { key: 'openedition:documents' },
      }

      expect(openedition.getFeedSpellings('documents', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(openedition, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(openedition, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(openedition.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the journal', () => {
      const value = 'https://journals.openedition.org/feed.php/backend.html?format=rssdocuments'

      expect(openedition.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
