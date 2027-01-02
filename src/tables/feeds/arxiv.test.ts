import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { arxiv } from './arxiv.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rss.arxiv.org/rss/cs.CL', { key: 'arxiv:category', format: 'rss' }],
  ['http://rss.arxiv.org/rss/cs.CL', { key: 'arxiv:category', format: 'rss' }],
  ['https://rss.arxiv.org/rss/astro-ph', { key: 'arxiv:category', format: 'rss' }],
  ['https://export.arxiv.org/rss/cs.CL', { key: 'arxiv:category', format: 'rss' }],
  ['https://arxiv.org/rss/cs.CL', { key: 'arxiv:category', format: 'rss' }],
  ['https://rss.arxiv.org/atom/cs.CL', { key: 'arxiv:category', format: 'atom' }],
  ['https://arxiv.org/a/cruz_a_1.atom', { key: 'arxiv:author', format: 'atom' }],
  ['https://arxiv.org/a/cruz_a_1.atom2', { key: 'arxiv:author', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.arxiv.org/rss/cs.CL', { key: 'arxiv:category', format: 'rss' }],
  ['https://rss.arxiv.org/rss/cs.CL/', { key: 'arxiv:category', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://export.arxiv.org/rss/cs.CL?mirror=export&version=2.0',
    'https://rss.arxiv.org/rss/cs.CL',
  ],
  ['http://rss.arxiv.org/rss/cs.CL', 'http://rss.arxiv.org/rss/cs.CL'],
  ['https://export.arxiv.org/rss/cs.CL', 'https://rss.arxiv.org/rss/cs.CL'],
  ['https://arxiv.org/rss/cs.CL', 'https://rss.arxiv.org/rss/cs.CL'],
  ['https://rss.arxiv.org/rss/cs.AI+q-bio.NC', 'https://rss.arxiv.org/rss/cs.AI+q-bio.NC'],
  ['https://rss.arxiv.org/atom/cs.CL', 'https://rss.arxiv.org/atom/cs.CL'],
  ['https://arxiv.org/a/cruz_a_1.atom2', 'https://arxiv.org/a/cruz_a_1.atom'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.arxiv.org/rss/cs.CL', 'https://rss.arxiv.org/rss/cs.CL'],
  ['https://rss.arxiv.org/rss/cs.CL/', 'https://rss.arxiv.org/rss/cs.CL'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://arxiv.org/a/cruz.a.atom',
  'https://arxiv.org/list/cs.CL/recent',
  'https://arxiv.org/a/cruz_a_1',
  'https://arxiv.org/abs/2401.00001',
  'https://rss.arxiv.org/rss',
  'https://example.com/rss/cs.CL',
]

describe('arxiv', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(arxiv, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(arxiv.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(arxiv, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a category', () => {
      const value = { category: 'cs.CL' }
      const expected = 'https://rss.arxiv.org/rss/cs.CL'

      expect(arxiv.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the Atom feed of a category', () => {
      const value = { category: 'cs.CL' }
      const expected = 'https://rss.arxiv.org/atom/cs.CL'

      expect(arxiv.getFeedUrl('category', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of an author', () => {
      const value = { authorId: 'cruz_a_1' }
      const expected = 'https://arxiv.org/a/cruz_a_1.atom'

      expect(arxiv.getFeedUrl('author', { values: value })).toBe(expected)
    })

    it('should build the feed of an author with an ORCID iD', () => {
      const value = { authorId: '0000-0002-1825-0097' }
      const expected = 'https://arxiv.org/a/0000-0002-1825-0097.atom'

      expect(arxiv.getFeedUrl('author', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(arxiv, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(arxiv.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as %s', (value, expected) => {
        expectMainFeedUrl(arxiv, [value, expected], true)
      })
    })
  })
})
