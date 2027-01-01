import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { theOpenJournals } from './theOpenJournals.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://joss.theoj.org/papers/by/Ana%20Cruz.atom', { key: 'the-open-journals:author' }],
  ['https://joss.theoj.org/papers/tagged/astronomy.atom', { key: 'the-open-journals:tag' }],
  ['https://joss.theoj.org/papers/in/C++.atom', { key: 'the-open-journals:language' }],
  [
    'https://joss.theoj.org/papers/reviewed_by/@anacruz.atom',
    { key: 'the-open-journals:reviewer' },
  ],
  ['https://joss.theoj.org/papers/edited_by/@anacruz.atom', { key: 'the-open-journals:editor' }],
  ['https://joss.theoj.org/papers/published.atom', { key: 'the-open-journals:published' }],
  ['https://joss.theoj.org/papers/active.atom', { key: 'the-open-journals:active' }],
  ['https://joss.theoj.org/papers.atom', { key: 'the-open-journals:papers' }],
  ['https://jose.theoj.org/papers.atom', { key: 'the-open-journals:papers' }],
  ['http://joss.theoj.org/papers.atom', { key: 'the-open-journals:papers' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://joss.theoj.org/papers/reviewed_by/%40anacruz.atom',
    'https://joss.theoj.org/papers/reviewed_by/@anacruz.atom',
  ],
  ['https://joss.theoj.org/papers/in/C++.atom', 'https://joss.theoj.org/papers/in/C++.atom'],
  ['https://jose.theoj.org/papers/published.atom', 'https://jose.theoj.org/papers/published.atom'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://joss.theoj.org/papers',
  'https://joss.theoj.org/papers/by/Ana%20Cruz',
  'https://joss.theoj.org/papers/10.21105/joss.00001',
  'https://astro.theoj.org/papers.atom',
  'https://example.com/papers.atom',
]

describe('theOpenJournals', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(theOpenJournals, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(theOpenJournals.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of an author', () => {
      const value = {
        scheme: 'https',
        host: 'joss.theoj.org',
        author: 'Ana Cruz',
      }
      const expected = 'https://joss.theoj.org/papers/by/Ana%20Cruz.atom'

      expect(theOpenJournals.getFeedUrl('author', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'joss.theoj.org',
        tag: 'astronomy',
      }
      const expected = 'https://joss.theoj.org/papers/tagged/astronomy.atom'

      expect(theOpenJournals.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a language', () => {
      const value = {
        scheme: 'https',
        host: 'joss.theoj.org',
        language: 'Python',
      }
      const expected = 'https://joss.theoj.org/papers/in/Python.atom'

      expect(theOpenJournals.getFeedUrl('language', { values: value })).toBe(expected)
    })

    it('should build the feed of a reviewer', () => {
      const value = {
        scheme: 'https',
        host: 'joss.theoj.org',
        reviewer: '@anacruz',
      }
      const expected = 'https://joss.theoj.org/papers/reviewed_by/@anacruz.atom'

      expect(theOpenJournals.getFeedUrl('reviewer', { values: value })).toBe(expected)
    })

    it('should build the feed of an editor', () => {
      const value = {
        scheme: 'https',
        host: 'joss.theoj.org',
        editor: '@anacruz',
      }
      const expected = 'https://joss.theoj.org/papers/edited_by/@anacruz.atom'

      expect(theOpenJournals.getFeedUrl('editor', { values: value })).toBe(expected)
    })

    it('should build the feed of published papers', () => {
      const value = {
        scheme: 'https',
        host: 'jose.theoj.org',
      }
      const expected = 'https://jose.theoj.org/papers/published.atom'

      expect(theOpenJournals.getFeedUrl('published', { values: value })).toBe(expected)
    })

    it('should build the feed of active papers', () => {
      const value = {
        scheme: 'https',
        host: 'jose.theoj.org',
      }
      const expected = 'https://jose.theoj.org/papers/active.atom'

      expect(theOpenJournals.getFeedUrl('active', { values: value })).toBe(expected)
    })

    it('should build the feed of all papers', () => {
      const value = {
        scheme: 'https',
        host: 'jose.theoj.org',
      }
      const expected = 'https://jose.theoj.org/papers.atom'

      expect(theOpenJournals.getFeedUrl('papers', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(theOpenJournals, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(theOpenJournals.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
