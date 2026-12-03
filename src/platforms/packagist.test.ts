import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { packagist } from './packagist.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://packagist.org/feeds/package.alice/example-package.rss',
    { key: 'packagist:releases', format: 'rss' },
  ],
  [
    'https://packagist.org/feeds/package.alice/example-package.atom',
    { key: 'packagist:releases', format: 'atom' },
  ],
  [
    'https://packagist.org/feeds/package.example.net/example.net-bs5.rss',
    { key: 'packagist:releases', format: 'rss' },
  ],
  [
    'https://packagist.org/feeds/package.alice/example.device.detection.atom',
    { key: 'packagist:releases', format: 'atom' },
  ],
  ['https://packagist.org/feeds/vendor.alice.rss', { key: 'packagist:vendor', format: 'rss' }],
  ['https://packagist.org/feeds/vendor.alice.atom', { key: 'packagist:vendor', format: 'atom' }],
  [
    'https://packagist.org/feeds/vendor.example.net.rss',
    { key: 'packagist:vendor', format: 'rss' },
  ],
  ['https://packagist.org/feeds/vendor.packages.rss', { key: 'packagist:vendor', format: 'rss' }],
  ['https://packagist.org/feeds/packages.rss', { key: 'packagist:new-packages', format: 'rss' }],
  ['https://packagist.org/feeds/packages.atom', { key: 'packagist:new-packages', format: 'atom' }],
  ['http://packagist.org/feeds/packages.rss', { key: 'packagist:new-packages', format: 'rss' }],
  ['https://packagist.org/feeds/releases.rss', { key: 'packagist:new-releases', format: 'rss' }],
  ['https://packagist.org/feeds/releases.atom', { key: 'packagist:new-releases', format: 'atom' }],
  [
    'https://packagist.org/feeds/extensions.rss',
    { key: 'packagist:new-extensions', format: 'rss' },
  ],
  [
    'https://packagist.org/feeds/extensions.atom',
    { key: 'packagist:new-extensions', format: 'atom' },
  ],
  [
    'https://packagist.org/feeds/extension-releases.rss',
    { key: 'packagist:extension-releases', format: 'rss' },
  ],
  [
    'https://packagist.org/feeds/extension-releases.atom',
    { key: 'packagist:extension-releases', format: 'atom' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://packagist.org/feeds/packages.rss', 'https://packagist.org/feeds/packages.rss'],
  [
    'http://packagist.org/feeds/package.alice/example-package.atom',
    'https://packagist.org/feeds/package.alice/example-package.atom',
  ],
  ['http://packagist.org/feeds/vendor.alice.rss', 'https://packagist.org/feeds/vendor.alice.rss'],
]

const feedMainUrls = [
  'https://packagist.org/feeds/package.alice/example-package.rss',
  'https://packagist.org/feeds/package.alice/example-package.atom',
  'https://packagist.org/feeds/vendor.alice.rss',
  'https://packagist.org/feeds/vendor.alice.atom',
  'https://packagist.org/feeds/packages.rss',
  'https://packagist.org/feeds/packages.atom',
  'https://packagist.org/feeds/releases.rss',
  'https://packagist.org/feeds/releases.atom',
  'https://packagist.org/feeds/extensions.rss',
  'https://packagist.org/feeds/extensions.atom',
  'https://packagist.org/feeds/extension-releases.rss',
  'https://packagist.org/feeds/extension-releases.atom',
]

const feedLeftAloneUrls = [
  'http://packagist.org/packages/alice/example-package',
  'http://example.com/feeds/packages.rss',
]

const pageCases: Array<PageCase> = [
  ['https://packagist.org/packages/acme/logger', 'package', { vendor: 'acme', name: 'logger' }],
  ['https://packagist.org/packages/acme', 'vendor', { vendor: 'acme' }],
  ['https://packagist.org/extensions', 'extensions', {}],
  ['https://packagist.org/', 'home', {}],
  [
    'https://packagist.org/packages/acme/logger/stats',
    'package',
    { vendor: 'acme', name: 'logger' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://packagist.org/packages/acme/', 'vendor', { vendor: 'acme' }],
]

const refusedPageValues: Array<string> = [
  'https://packagist.org/packages/list.json',
  'https://packagist.org/packages/monolog/monolog.json',
  'https://example.com/packages/acme/logger',
  'https://example.com/',
  'not-a-url',
]

describe('packagist', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = packagist.feeds.readUrl(value)

      expect(packagist.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a package page', () => {
      const value = 'https://packagist.org/packages/alice/example-package'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a vendor page', () => {
      const value = 'https://packagist.org/packages/alice'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a package feed without its format', () => {
      const value = 'https://packagist.org/feeds/package.alice/example-package'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a package feed without a package name', () => {
      const value = 'https://packagist.org/feeds/package.alice.rss'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a vendor feed name', () => {
      const value = 'https://packagist.org/feeds/vendor.alice/example-package.rss'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site-wide feed in a format the table does not hold', () => {
      const value = 'https://packagist.org/feeds/packages.json'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name the table does not hold', () => {
      const value = 'https://packagist.org/feeds/security-advisories.rss'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feeds index', () => {
      const value = 'https://packagist.org/feeds/'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the JSON API', () => {
      const value = 'https://packagist.org/packages/list.json'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feeds/packages.rss'

      expect(packagist.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS releases feed of a package', () => {
      const value = {
        vendor: 'alice',
        name: 'example-package',
      }
      const expected = 'https://packagist.org/feeds/package.alice/example-package.rss'

      expect(packagist.feeds.getFeedUrl('releases', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom releases feed of a package', () => {
      const value = {
        vendor: 'alice',
        name: 'example-package',
      }
      const expected = 'https://packagist.org/feeds/package.alice/example-package.atom'

      expect(packagist.feeds.getFeedUrl('releases', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should keep the dots of a vendor and a package name', () => {
      const value = {
        vendor: 'example.net',
        name: 'example.net-bs5',
      }
      const expected = 'https://packagist.org/feeds/package.example.net/example.net-bs5.rss'

      expect(packagist.feeds.getFeedUrl('releases', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined for the releases feed without a package name', () => {
      const value = { vendor: 'alice' }
      const feedUrl = packagist.feeds.getFeedUrl('releases', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build the RSS feed of a vendor', () => {
      const value = { vendor: 'alice' }
      const expected = 'https://packagist.org/feeds/vendor.alice.rss'

      expect(packagist.feeds.getFeedUrl('vendor', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a vendor', () => {
      const value = { vendor: 'alice' }
      const expected = 'https://packagist.org/feeds/vendor.alice.atom'

      expect(packagist.feeds.getFeedUrl('vendor', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the vendor feed without a vendor', () => {
      const value = {}

      expect(packagist.feeds.getFeedUrl('vendor', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should build the RSS new packages feed', () => {
      const value = {}
      const expected = 'https://packagist.org/feeds/packages.rss'

      expect(packagist.feeds.getFeedUrl('new-packages', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom new packages feed', () => {
      const value = {}
      const expected = 'https://packagist.org/feeds/packages.atom'

      expect(packagist.feeds.getFeedUrl('new-packages', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS new releases feed', () => {
      const value = {}
      const expected = 'https://packagist.org/feeds/releases.rss'

      expect(packagist.feeds.getFeedUrl('new-releases', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom new releases feed', () => {
      const value = {}
      const expected = 'https://packagist.org/feeds/releases.atom'

      expect(packagist.feeds.getFeedUrl('new-releases', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS new extensions feed', () => {
      const value = {}
      const expected = 'https://packagist.org/feeds/extensions.rss'

      expect(packagist.feeds.getFeedUrl('new-extensions', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom new extensions feed', () => {
      const value = {}
      const expected = 'https://packagist.org/feeds/extensions.atom'

      expect(packagist.feeds.getFeedUrl('new-extensions', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS extension releases feed', () => {
      const value = {}
      const expected = 'https://packagist.org/feeds/extension-releases.rss'
      const feedUrl = packagist.feeds.getFeedUrl('extension-releases', {
        values: value,
        format: 'rss',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the Atom extension releases feed', () => {
      const value = {}
      const expected = 'https://packagist.org/feeds/extension-releases.atom'
      const feedUrl = packagist.feeds.getFeedUrl('extension-releases', {
        values: value,
        format: 'atom',
      })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a vendor with its hint', () => {
      const value = { vendor: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://packagist.org/feeds/vendor.alice.atom',
        hint: { key: 'packagist:vendor', format: 'atom' },
      }

      expect(packagist.feeds.getFeedEntry('vendor', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = packagist.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [packagist])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = packagist.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [packagist])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [packagist])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = packagist.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(packagist.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://packagist.org/Packages/acme/logger'
      const page = packagist.pages.readUrl(value)

      expect(page?.key).toBe('package')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = packagist.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
