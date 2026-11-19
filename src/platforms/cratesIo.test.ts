import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { cratesIo } from './cratesIo.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://static.crates.io/rss/crates/example.xml', { key: 'crates-io:releases' }],
  ['https://static.crates.io/rss/crates.xml', { key: 'crates-io:new-crates' }],
  ['https://static.crates.io/rss/updates.xml', { key: 'crates-io:updates' }],
]

const mainUrlCases: Array<[string, string]> = [
  [
    'http://static.crates.io/rss/crates/example.xml',
    'https://static.crates.io/rss/crates/example.xml',
  ],
  ['http://static.crates.io/rss/crates.xml', 'https://static.crates.io/rss/crates.xml'],
  ['http://static.crates.io/rss/updates.xml', 'https://static.crates.io/rss/updates.xml'],
]

describe('cratesIo', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(cratesIo.feeds.getFeedHint(value)).toEqual(expected)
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

      expect(cratesIo.feeds.getFeedUrl('releases', value)).toBe(expected)
    })

    it('should build the releases feed of a crate with a hyphen in its name', () => {
      const value = { crate: 'example-crate' }
      const expected = 'https://static.crates.io/rss/crates/example-crate.xml'

      expect(cratesIo.feeds.getFeedUrl('releases', value)).toBe(expected)
    })

    it('should keep the case of the crate name', () => {
      const value = { crate: 'Example' }
      const expected = 'https://static.crates.io/rss/crates/Example.xml'

      expect(cratesIo.feeds.getFeedUrl('releases', value)).toBe(expected)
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

      expect(cratesIo.feeds.getFeedUrl('releases', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the releases feed with its hint', () => {
      const value = { crate: 'example_crate' }
      const expected: FeedEntry = {
        uri: 'https://static.crates.io/rss/crates/example_crate.xml',
        hint: { key: 'crates-io:releases' },
      }

      expect(cratesIo.feeds.getFeedEntry('releases', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [cratesIo])).toBe(expected)
    })

    it('should return undefined for a releases feed over https', () => {
      const value = 'https://static.crates.io/rss/crates/example.xml'

      expect(getMainFeedUrl(value, [cratesIo])).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://crates.io/rss/crates/example.xml'

      expect(getMainFeedUrl(value, [cratesIo])).toBeUndefined()
    })
  })
})
