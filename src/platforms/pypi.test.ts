import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { pypi } from './pypi.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://pypi.org/rss/project/md5util/releases.xml', { key: 'pypi:releases' }],
  ['https://pypi.org/rss/project/micropython-uaioftp/releases.xml', { key: 'pypi:releases' }],
  ['https://pypi.org/rss/project/zope.interface/releases.xml', { key: 'pypi:releases' }],
  ['http://pypi.org/rss/project/md5util/releases.xml', { key: 'pypi:releases' }],
  ['https://pypi.org/rss/packages.xml', { key: 'pypi:new-packages' }],
  ['https://pypi.org/rss/updates.xml', { key: 'pypi:updates' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.pypi.org/rss/project/md5util/releases.xml', { key: 'pypi:releases' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://pypi.org/rss/project/md5util/releases.xml',
    'https://pypi.org/rss/project/md5util/releases.xml',
  ],
  ['http://pypi.org/rss/updates.xml', 'https://pypi.org/rss/updates.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.pypi.org/rss/project/md5util/releases.xml',
    'https://pypi.org/rss/project/md5util/releases.xml',
  ],
  ['https://www.pypi.org/rss/packages.xml', 'https://pypi.org/rss/packages.xml'],
]

const feedMainUrls = [
  'https://pypi.org/rss/project/md5util/releases.xml',
  'https://pypi.org/rss/packages.xml',
  'https://pypi.org/rss/updates.xml',
]

const feedLeftAloneUrls = [
  'https://pypi.org/project/md5util/',
  'https://example.com/rss/updates.xml',
]

const pageCases: Array<PageCase> = [
  ['https://pypi.org/project/example-package/', 'project', { project: 'example-package' }],
  ['https://pypi.org/', 'home', {}],
  ['https://pypi.org/help/', 'home', {}],
  ['https://pypi.org/project/example-package/1.0.0/', 'project', { project: 'example-package' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.pypi.org/Project/Example_Package.Core',
    'project',
    { project: 'Example_Package.Core' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/project/example-package/',
  'not-a-url',
]

describe('pypi', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = pypi.feeds.readUrl(value)

      expect(pypi.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a project page', () => {
      const value = 'https://pypi.org/project/md5util/'

      expect(pypi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project feed path without releases.xml', () => {
      const value = 'https://pypi.org/rss/project/md5util/'

      expect(pypi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a releases path without a project', () => {
      const value = 'https://pypi.org/rss/project/releases.xml'

      expect(pypi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed directory', () => {
      const value = 'https://pypi.org/rss/'

      expect(pypi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a releases feed path on another host', () => {
      const value = 'https://example.com/rss/project/md5util/releases.xml'

      expect(pypi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the updates feed path on another host', () => {
      const value = 'https://example.com/rss/updates.xml'

      expect(pypi.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(pypi.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the releases feed of a project', () => {
      const value = { project: 'md5util' }
      const expected = 'https://pypi.org/rss/project/md5util/releases.xml'

      expect(pypi.feeds.getFeedUrl('releases', { values: value })).toBe(expected)
    })

    it('should keep a dot in a project name', () => {
      const value = { project: 'zope.interface' }
      const expected = 'https://pypi.org/rss/project/zope.interface/releases.xml'

      expect(pypi.feeds.getFeedUrl('releases', { values: value })).toBe(expected)
    })

    it('should return undefined for the releases feed without a project', () => {
      const value = {}

      expect(pypi.feeds.getFeedUrl('releases', { values: value })).toBeUndefined()
    })

    it('should build the new packages feed', () => {
      const expected = 'https://pypi.org/rss/packages.xml'

      expect(pypi.feeds.getFeedUrl('new-packages')).toBe(expected)
    })

    it('should build the updates feed', () => {
      const expected = 'https://pypi.org/rss/updates.xml'

      expect(pypi.feeds.getFeedUrl('updates')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = pypi.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [pypi])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = pypi.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [pypi])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [pypi])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [pypi])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = pypi.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(pypi.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.pypi.org/PRoject/Example_Package.Core'
      const page = pypi.pages.readUrl(value)

      expect(page?.key).toBe('project')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = pypi.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
