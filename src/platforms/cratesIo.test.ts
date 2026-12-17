import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { cratesIo } from './cratesIo.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://static.crates.io/rss/crates/example.xml', { key: 'crates-io:releases' }],
  ['https://static.crates.io/rss/crates.xml', { key: 'crates-io:new-crates' }],
  ['https://static.crates.io/rss/updates.xml', { key: 'crates-io:updates' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://static.crates.io/rss/crates/example.xml',
    'http://static.crates.io/rss/crates/example.xml',
  ],
  ['http://static.crates.io/rss/crates.xml', 'http://static.crates.io/rss/crates.xml'],
  ['http://static.crates.io/rss/updates.xml', 'http://static.crates.io/rss/updates.xml'],
]

const pageCases: Array<PageCase> = [
  ['https://crates.io/crates/serde', 'crate', { crate: 'serde' }],
  ['https://crates.io/', 'home', {}],
  ['https://crates.io/crates/example-crate', 'crate', { crate: 'example-crate' }],
  ['https://crates.io/crates/example_crate', 'crate', { crate: 'example_crate' }],
  ['https://crates.io/crates/example-crate/1.0.0', 'crate', { crate: 'example-crate' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://crates.io/Crates/Example', 'crate', { crate: 'Example' }],
]

const refusedPageValues: Array<string> = [
  'https://crates.io/search?q=serde',
  'https://example.com/crates/serde',
  'https://example.com/crates/example-crate',
  'https://example.com/',
  'https://crates.io/crates',
  'not-a-url',
]

describe('cratesIo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(cratesIo, [value, expected], false)
    })

    it('should return the releases hint for a crate name with a hyphen', () => {
      const value = 'https://static.crates.io/rss/crates/example-crate.xml'
      const expected: FeedHint = { key: 'crates-io:releases' }

      expect(cratesIo.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the releases hint for a crate name with an underscore', () => {
      const value = 'https://static.crates.io/rss/crates/example_crate.xml'
      const expected: FeedHint = { key: 'crates-io:releases' }

      expect(cratesIo.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the releases hint for a releases feed over http', () => {
      const value = 'http://static.crates.io/rss/crates/example.xml'
      const expected: FeedHint = { key: 'crates-io:releases' }

      expect(cratesIo.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a crate page', () => {
      const value = 'https://crates.io/crates/example'

      expect(cratesIo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://crates.io/rss/crates/example.xml'

      expect(cratesIo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.crates.io/rss/crates.xml'

      expect(cratesIo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a releases path without the xml extension', () => {
      const value = 'https://static.crates.io/rss/crates/example'

      expect(cratesIo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a releases path that names no crate', () => {
      const value = 'https://static.crates.io/rss/crates/'

      expect(cratesIo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed name', () => {
      const value = 'https://static.crates.io/rss/other.xml'

      expect(cratesIo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss/crates/example.xml'

      expect(cratesIo.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the releases feed of a crate', () => {
      const value = { crate: 'example_crate' }
      const expected = 'https://static.crates.io/rss/crates/example_crate.xml'

      expect(cratesIo.feeds.getFeedUrl('releases', { values: value })).toBe(expected)
    })

    it('should build the releases feed of a crate with a hyphen in its name', () => {
      const value = { crate: 'example-crate' }
      const expected = 'https://static.crates.io/rss/crates/example-crate.xml'

      expect(cratesIo.feeds.getFeedUrl('releases', { values: value })).toBe(expected)
    })

    it('should keep the case of the crate name', () => {
      const value = { crate: 'Example' }
      const expected = 'https://static.crates.io/rss/crates/Example.xml'

      expect(cratesIo.feeds.getFeedUrl('releases', { values: value })).toBe(expected)
    })

    it('should build the new crates feed', () => {
      const value = 'new-crates'
      const expected = 'https://static.crates.io/rss/crates.xml'

      expect(cratesIo.feeds.getFeedUrl(value)).toBe(expected)
    })

    it('should build the updates feed', () => {
      const value = 'updates'
      const expected = 'https://static.crates.io/rss/updates.xml'

      expect(cratesIo.feeds.getFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a releases feed without a crate', () => {
      const value = {}

      expect(cratesIo.feeds.getFeedUrl('releases', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the releases feed with its hint', () => {
      const value = { crate: 'example_crate' }
      const expected: FeedEntry = {
        uri: 'https://static.crates.io/rss/crates/example_crate.xml',
        hint: { key: 'crates-io:releases' },
      }

      expect(cratesIo.feeds.getFeedEntry('releases', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(cratesIo, [value, expected], false)
    })

    it('should keep a releases feed over https', () => {
      const value = 'https://static.crates.io/rss/crates/example.xml'

      expect(getMainFeedUrl(value, [cratesIo])).toBe(value)
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://crates.io/rss/crates/example.xml'

      expect(getMainFeedUrl(value, [cratesIo])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(cratesIo.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(cratesIo.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://crates.io/Crates/serde'
      const page = cratesIo.pages.readUrl(value)

      expect(page?.key).toBe('crate')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(cratesIo.pages, [value, key, params], true)
      })
    })
  })
})
