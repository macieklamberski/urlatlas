import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { rubygems } from './rubygems.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rubygems.org/gems/example/versions.atom', { key: 'rubygems:versions' }],
  ['http://rubygems.org/gems/example/versions.atom', { key: 'rubygems:versions' }],
  ['https://rubygems.org/gems/Example_Gem/versions.atom', { key: 'rubygems:versions' }],
  ['https://index.rubygems.org/gems/example/versions.atom', { key: 'rubygems:versions' }],
  ['https://bundler.rubygems.org/gems/example/versions.atom', { key: 'rubygems:versions' }],
  ['https://rubygems.org/gems.atom', { key: 'rubygems:latest-gems' }],
  ['http://rubygems.org/gems.atom', { key: 'rubygems:latest-gems' }],
  ['https://index.rubygems.org/gems.atom', { key: 'rubygems:latest-gems' }],
  ['https://bundler.rubygems.org/gems.atom', { key: 'rubygems:latest-gems' }],
  ['https://rubygems.org/dashboard.atom?api_key=0123456789abcdef', { key: 'rubygems:dashboard' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.rubygems.org/gems/example/versions.atom', { key: 'rubygems:versions' }],
  ['https://www.rubygems.org/gems.atom', { key: 'rubygems:latest-gems' }],
]

const feedMainUrls = [
  'https://rubygems.org/gems/example/versions.atom',
  'https://index.rubygems.org/gems/example/versions.atom',
  'https://bundler.rubygems.org/gems/example/versions.atom',
  'https://rubygems.org/gems.atom',
  'https://index.rubygems.org/gems.atom',
  'https://bundler.rubygems.org/gems.atom',
  'https://rubygems.org/dashboard.atom?api_key=0123456789abcdef',
]

const feedPageValues: Array<string> = [
  'https://rubygems.org/',
  'https://rubygems.org/gems',
  'https://rubygems.org/gems/example',
  'https://rubygems.org/gems/example/versions',
  'https://rubygems.org/gems/example/versions/1.0.0',
  'https://index.rubygems.org/gems/example',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://rubygems.org/gems/example/versions.atom',
    'https://rubygems.org/gems/example/versions.atom',
  ],
  [
    'http://index.rubygems.org/gems/example/versions.atom',
    'https://index.rubygems.org/gems/example/versions.atom',
  ],
  ['http://rubygems.org/gems.atom', 'https://rubygems.org/gems.atom'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.rubygems.org/gems/example/versions.atom',
    'https://rubygems.org/gems/example/versions.atom',
  ],
  ['https://www.rubygems.org/gems.atom', 'https://rubygems.org/gems.atom'],
]

const feedLeftAloneUrls = [
  'https://rubygems.org/gems/example/versions.atom/',
  'https://rubygems.org/gems.atom/',
]

const feedUnchangedValues: Array<string> = ['https://rubygems.org/gems/example']

const pageCases: Array<PageCase> = [
  ['https://rubygems.org/gems/RedCloth', 'gem', { gem: 'RedCloth' }],
  ['https://rubygems.org/', 'home', {}],
  ['https://rubygems.org/gems/example', 'gem', { gem: 'example' }],
  ['https://rubygems.org/gems/example-gem', 'gem', { gem: 'example-gem' }],
  ['https://rubygems.org/gems/example_gem/versions/1.0.0', 'gem', { gem: 'example_gem' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://rubygems.org/Gems/ExampleGem', 'gem', { gem: 'ExampleGem' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/gems/example',
  'https://example.com/',
  'not-a-url',
]

describe('rubygems', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = rubygems.feeds.readUrl(value)

      expect(rubygems.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedPageValues)('should return undefined for the page %s', (value) => {
      expect(rubygems.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the dashboard feed without an API key', () => {
      const value = 'https://rubygems.org/dashboard.atom'

      expect(rubygems.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the dashboard feed on the index host', () => {
      const value = 'https://index.rubygems.org/dashboard.atom?api_key=0123456789abcdef'

      expect(rubygems.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a versions feed below a version', () => {
      const value = 'https://rubygems.org/gems/example/1.0.0/versions.atom'

      expect(rubygems.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another RubyGems host', () => {
      const value = 'https://blog.rubygems.org/gems/example/versions.atom'

      expect(rubygems.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/gems/example/versions.atom'

      expect(rubygems.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(rubygems.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the versions feed of a gem', () => {
      const value = { gem: 'example' }
      const expected = 'https://rubygems.org/gems/example/versions.atom'

      expect(rubygems.feeds.getFeedUrl('versions', { values: value })).toBe(expected)
    })

    it('should keep the case of a gem name', () => {
      const value = { gem: 'RedCloth' }
      const expected = 'https://rubygems.org/gems/RedCloth/versions.atom'

      expect(rubygems.feeds.getFeedUrl('versions', { values: value })).toBe(expected)
    })

    it('should return undefined for the versions feed without a gem', () => {
      const value = {}

      expect(rubygems.feeds.getFeedUrl('versions', { values: value })).toBeUndefined()
    })

    it('should build the latest gems feed', () => {
      const expected = 'https://rubygems.org/gems.atom'

      expect(rubygems.feeds.getFeedUrl('latest-gems')).toBe(expected)
    })

    it('should build the dashboard feed with an API key', () => {
      const value = { apiKey: '0123456789abcdef' }
      const expected = 'https://rubygems.org/dashboard.atom?api_key=0123456789abcdef'

      expect(rubygems.feeds.getFeedUrl('dashboard', { values: value })).toBe(expected)
    })

    it('should return undefined for the dashboard feed without an API key', () => {
      const value = {}

      expect(rubygems.feeds.getFeedUrl('dashboard', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the versions feed of a gem with its hint', () => {
      const value = { gem: 'example' }
      const expected: FeedEntry = {
        uri: 'https://rubygems.org/gems/example/versions.atom',
        hint: { key: 'rubygems:versions' },
      }

      expect(rubygems.feeds.getFeedEntry('versions', { values: value })).toEqual(expected)
    })

    it('should return the latest gems feed with its hint', () => {
      const expected: FeedEntry = {
        uri: 'https://rubygems.org/gems.atom',
        hint: { key: 'rubygems:latest-gems' },
      }

      expect(rubygems.feeds.getFeedEntry('latest-gems')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = rubygems.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [rubygems])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [rubygems])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = rubygems.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [rubygems])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [rubygems])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [rubygems])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = rubygems.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(rubygems.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://rubygems.org/Gems/RedCloth'
      const page = rubygems.pages.readUrl(value)

      expect(page?.key).toBe('gem')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = rubygems.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
