import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { tildes } from './tildes.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://tildes.net/~example/topics.rss', { key: 'tildes:group', format: 'rss' }],
  ['https://tildes.net/~example/topics.atom', { key: 'tildes:group', format: 'atom' }],
  ['http://tildes.net/~example/topics.rss', { key: 'tildes:group', format: 'rss' }],
  ['https://tildes.net/~example.sub/topics.atom', { key: 'tildes:group', format: 'atom' }],
  [
    'https://tildes.net/~example/topics.atom?order=activity&period=30d',
    { key: 'tildes:group', format: 'atom' },
  ],
  [
    'https://tildes.net/~example/topics.rss?tag=example',
    { key: 'tildes:group-tag', format: 'rss' },
  ],
  [
    'https://tildes.net/~example/topics.atom?tag=example',
    { key: 'tildes:group-tag', format: 'atom' },
  ],
  ['https://tildes.net/topics.rss', { key: 'tildes:topics', format: 'rss' }],
  ['https://tildes.net/topics.atom', { key: 'tildes:topics', format: 'atom' }],
  ['https://tildes.net/topics.rss?tag=example', { key: 'tildes:tag', format: 'rss' }],
  ['https://tildes.net/topics.atom?tag=example', { key: 'tildes:tag', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'http://www.tildes.net/~example/topics.rss?tag=example',
    { key: 'tildes:group-tag', format: 'rss' },
  ],
  ['http://www.tildes.net/topics.rss', { key: 'tildes:topics', format: 'rss' }],
  ['http://www.tildes.net/topics.atom?tag=example', { key: 'tildes:tag', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://tildes.net/~example/topics.rss', 'https://tildes.net/~example/topics.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.tildes.net/~example/topics.rss?tag=example',
    'https://tildes.net/~example/topics.rss?tag=example',
  ],
  ['http://www.tildes.net/topics.rss', 'https://tildes.net/topics.rss'],
  ['http://www.tildes.net/topics.atom?tag=example', 'https://tildes.net/topics.atom?tag=example'],
]

const feedLeftAloneUrls = [
  'https://www.tildes.net/~example/topics.atom/',
  'https://tildes.net/topics.atom/',
]

const pageCases: Array<PageCase> = [
  ['https://tildes.net/~comp', 'group', { group: 'comp' }],
  ['https://tildes.net/~comp?tag=python', 'group', { group: 'comp', tag: 'python' }],
  ['https://tildes.net/', 'home', {}],
  ['https://tildes.net/groups', 'home', {}],
  ['https://tildes.net/~tech', 'group', { group: 'tech' }],
  ['https://tildes.net', 'home', {}],
  ['https://tildes.net/~tech/some-topic', 'group', { group: 'tech' }],
  ['https://tildes.net/~tech?tag=programming', 'group', { group: 'tech', tag: 'programming' }],
  ['https://tildes.net/?tag=programming', 'home', { tag: 'programming' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.tildes.net/~science', 'group', { group: 'science' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/~comp',
  'https://example.com',
  'https://example.com/',
  'not-a-url',
]

describe('tildes', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = tildes.feeds.readUrl(value)

      expect(tildes.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the home page', () => {
      const value = 'https://tildes.net/'

      expect(tildes.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'https://tildes.net/~example'

      expect(tildes.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://tildes.net/~example/1abc/example_topic'

      expect(tildes.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed path without the tilde', () => {
      const value = 'https://tildes.net/example/topics.rss'

      expect(tildes.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed with another extension', () => {
      const value = 'https://tildes.net/~example/topics.json'

      expect(tildes.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a subdomain', () => {
      const value = 'https://docs.tildes.net/topics.rss'

      expect(tildes.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/~example/topics.rss'

      expect(tildes.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(tildes.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a tag in a group', () => {
      const value = {
        group: 'example',
        tag: 'programming',
      }
      const expected = 'https://tildes.net/~example/topics.rss?tag=programming'

      expect(tildes.feeds.getFeedUrl('group-tag', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a tag in a group', () => {
      const value = {
        group: 'example',
        tag: 'programming',
      }
      const expected = 'https://tildes.net/~example/topics.atom?tag=programming'

      expect(tildes.feeds.getFeedUrl('group-tag', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode a tag in a group that holds +, & and spaces', () => {
      const value = {
        group: 'example',
        tag: 'c++ & rust',
      }
      const expected = 'https://tildes.net/~example/topics.rss?tag=c%2B%2B%20%26%20rust'

      expect(tildes.feeds.getFeedUrl('group-tag', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the group tag feed without a tag', () => {
      const value = { group: 'example' }

      expect(tildes.feeds.getFeedUrl('group-tag', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should build the RSS feed of a group', () => {
      const value = { group: 'example' }
      const expected = 'https://tildes.net/~example/topics.rss'

      expect(tildes.feeds.getFeedUrl('group', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a group', () => {
      const value = { group: 'example' }
      const expected = 'https://tildes.net/~example/topics.atom'

      expect(tildes.feeds.getFeedUrl('group', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a subgroup', () => {
      const value = { group: 'example.sub' }
      const expected = 'https://tildes.net/~example.sub/topics.atom'

      expect(tildes.feeds.getFeedUrl('group', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = { tag: 'programming' }
      const expected = 'https://tildes.net/topics.rss?tag=programming'

      expect(tildes.feeds.getFeedUrl('tag', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a tag', () => {
      const value = { tag: 'programming' }
      const expected = 'https://tildes.net/topics.atom?tag=programming'

      expect(tildes.feeds.getFeedUrl('tag', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = { tag: 'science fiction' }
      const expected = 'https://tildes.net/topics.atom?tag=science%20fiction'

      expect(tildes.feeds.getFeedUrl('tag', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the topics RSS feed', () => {
      const value = {}
      const expected = 'https://tildes.net/topics.rss'

      expect(tildes.feeds.getFeedUrl('topics', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the topics Atom feed', () => {
      const value = {}
      const expected = 'https://tildes.net/topics.atom'

      expect(tildes.feeds.getFeedUrl('topics', { values: value, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [tildes])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = tildes.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [tildes])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a group feed already on its main URL', () => {
      const value = 'https://tildes.net/~example/topics.rss'

      expect(getMainFeedUrl(value, [tildes])).toBe(value)
    })

    it('should keep a tag feed already on its main URL', () => {
      const value = 'https://tildes.net/topics.atom?tag=example'

      expect(getMainFeedUrl(value, [tildes])).toBe(value)
    })

    it('should return undefined for a group feed on the www host with a trailing slash', () => {
      const value = 'https://www.tildes.net/~example/topics.atom/'

      expect(getMainFeedUrl(value, [tildes])).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'http://www.tildes.net/~example'

      expect(getMainFeedUrl(value, [tildes])).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/~example/topics.rss'

      expect(getMainFeedUrl(value, [tildes])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [tildes])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = tildes.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(tildes.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://tildes.net/~comp?Tag=python'
      const page = tildes.pages.readUrl(value)

      expect(page?.key).toBe('group')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = tildes.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
