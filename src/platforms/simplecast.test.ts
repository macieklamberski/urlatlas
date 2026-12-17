import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectSchemeRead } from './cases.js'
import { simplecast } from './simplecast.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.simplecast.com/Ab3cDe9F', { key: 'simplecast:podcast' }],
  ['https://feeds.simplecast.com/_Ab3c_D_', { key: 'simplecast:podcast' }],
  ['http://feeds.simplecast.com/Ab3cDe9F', { key: 'simplecast:podcast' }],
  ['https://rss.simplecast.com/podcasts/4789/rss', { key: 'simplecast:podcast' }],
  ['http://rss.simplecast.com/podcasts/4789/rss', { key: 'simplecast:podcast' }],
]

const refusedFeedValues: Array<string> = [
  'https://feeds.simplecast.com/robots.txt',
  'https://feeds.simplecast.com/',
  'https://rss.simplecast.com/podcasts/alice/rss',
  'https://rss.simplecast.com/podcasts/4789/podcast',
  'https://alice.simplecast.com/',
  'https://example.com/Ab3cDe9F',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feeds.simplecast.com/Ab3cDe9F', 'http://feeds.simplecast.com/Ab3cDe9F'],
  ['http://rss.simplecast.com/podcasts/4789/rss', 'http://rss.simplecast.com/podcasts/4789/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://alice.simplecast.com/', 'show', { show: 'alice', scheme: 'https' }],
  ['https://alice.simplecast.com', 'show', { show: 'alice', scheme: 'https' }],
  ['http://alice.simplecast.com/episodes/some-episode', 'show', { show: 'alice', scheme: 'http' }],
  ['https://alice.simplecast.fm/', 'show', { show: 'alice', scheme: 'https' }],
  ['https://feeds.simplecast.com/Ab3cDe9F', 'feedHost', {}],
  ['https://feeds.simplecast.com', 'feedHost', {}],
  ['https://rss.simplecast.com/podcasts/4789/rss', 'feedHost', {}],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://alice.simplecast.fm/', 'https://alice.simplecast.com/'],
  ['http://alice.simplecast.fm/', 'http://alice.simplecast.com/'],
]

const refusedPageValues: Array<string> = [
  'https://simplecast.com/',
  'https://www.simplecast.com/',
  'https://simplecast.fm/',
  'https://blog.alice.simplecast.com/',
  'https://example.com/',
  'not-a-url',
]

describe('simplecast', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(simplecast, [value, expected], false)
    })

    it.each(refusedFeedValues)('should return undefined for %s', (value) => {
      expect(simplecast.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a token with a trailing slash', () => {
      const value = 'https://feeds.simplecast.com/Ab3cDe9F/'

      expect(simplecast.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a token', () => {
      const value = { token: 'Ab3cDe9F' }
      const expected = 'https://feeds.simplecast.com/Ab3cDe9F'

      expect(simplecast.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a show label alone', () => {
      const value = { show: 'alice' }

      expect(simplecast.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(simplecast, [value, expected], false)
    })

    it('should keep a legacy feed on its own URL', () => {
      const value = 'https://rss.simplecast.com/podcasts/4789/rss'

      expect(getMainFeedUrl(value, [simplecast])).toBe(value)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(simplecast.pages, [value, key, params], false)
    })

    it.each(pageMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(simplecast.pages, [value, expected], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(simplecast.pages.readUrl(value)).toBeUndefined()
    })
  })
})
