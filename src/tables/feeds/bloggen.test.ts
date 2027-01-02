import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedBuildOptions } from '../../types.js'
import { bloggen } from './bloggen.js'

type BloggenKey = Parameters<typeof bloggen.getFeedUrl>[0]

type FeedPick = Pick<FeedBuildOptions, 'format' | 'variant'>

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.bloggen.be/top_100.rss', { key: 'bloggen:most-read', format: 'rdf' }],
  ['https://www.bloggen.be/laatst_bijgewerkt.rss', { key: 'bloggen:updated', format: 'rdf' }],
  ['https://www.bloggen.be/runningfreaks/atom.xml', { key: 'bloggen:posts', format: 'atom' }],
  ['https://www.bloggen.be/runningfreaks/rdf.rss', { key: 'bloggen:posts', format: 'rss' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.bloggen.be/RunningFreaks/rdf.rss', { key: 'bloggen:posts', format: 'rss' }],
  ['https://bloggen.be/runningfreaks/rdf.rss', { key: 'bloggen:posts', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.bloggen.be/runningfreaks/atom.xml', 'http://www.bloggen.be/runningfreaks/atom.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.bloggen.be/RunningFreaks/rdf.rss', 'https://www.bloggen.be/runningfreaks/rdf.rss'],
  ['https://bloggen.be/runningfreaks/rdf.rss', 'https://www.bloggen.be/runningfreaks/rdf.rss'],
]

const feedBuildCases: Array<[BloggenKey, UrlValues, string]> = [
  ['posts', { blog: 'runningfreaks' }, 'https://www.bloggen.be/runningfreaks/atom.xml'],
  ['most-read', {}, 'https://www.bloggen.be/top_100.rss'],
  ['updated', {}, 'https://www.bloggen.be/laatst_bijgewerkt.rss'],
]

const feedPickedCases: Array<[BloggenKey, UrlValues, FeedPick, string]> = [
  [
    'posts',
    { blog: 'runningfreaks' },
    { format: 'rss' },
    'https://www.bloggen.be/runningfreaks/rdf.rss',
  ],
]

describe('bloggen', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bloggen, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(bloggen, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(bloggen, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(bloggen, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(bloggen.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it.each(feedPickedCases)(
      'should build the %s feed of %o for %o',
      (key, value, pick, expected) => {
        expect(bloggen.getFeedUrl(key, { values: value, ...pick })).toBe(expected)
      },
    )
  })
})
