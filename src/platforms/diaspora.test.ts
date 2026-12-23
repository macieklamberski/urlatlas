import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { diaspora } from './diaspora.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.org/u/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/u/alice.atom',
    'user',
    { username: 'alice.atom', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/public/alice',
    'public',
    { username: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/public/alice.atom',
    'public',
    { username: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/public/alice.atom.atom',
    'public',
    { username: 'alice.atom', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/public/alice.123',
    'public',
    { username: 'alice.123', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/people/a6d160218ed02ee7',
    'people',
    { username: 'a6d160218ed02ee7', scheme: 'https', host: 'example.org' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.org/U/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/People/a6d160218ed02ee7',
    'people',
    { username: 'a6d160218ed02ee7', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.org/stream', 'https://example.org/']

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/public/alice.atom', 'https://example.org/public/alice'],
  ['https://example.org/public/al.ice.atom', 'https://example.org/public/al.ice'],
  ['https://example.org/public/al.ice', 'https://example.org/public/al.ice'],
  ['https://example.org/people/abc123.atom', 'https://example.org/people/abc123'],
]

describe('diaspora', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on a pod, which nothing in the URL names', () => {
      const value = 'https://example.org/public/alice.atom'

      expect(diaspora.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.org/u/alice'

      expect(diaspora.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the pod of a profile page', () => {
      const value = 'https://example.org/u/alice'
      const params = { username: 'alice' }
      const expected = 'https://example.org/public/alice.atom'
      const pageFeeds = diaspora.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http pod', () => {
      const value = 'http://example.org/people/a6d160218ed02ee7'
      const params = { username: 'alice' }
      const expected = 'http://example.org/public/alice.atom'
      const pageFeeds = diaspora.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep a dot in the username', () => {
      const value = 'https://example.org/u/alice.atom'
      const params = { username: 'alice.atom' }
      const expected = 'https://example.org/public/alice.atom.atom'
      const pageFeeds = diaspora.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a pod', () => {
      const value = 'http://example.org/public/alice.atom'

      expect(getMainFeedUrl(value, [diaspora])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expect(diaspora.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(diaspora.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(diaspora.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/U/alice'
      const options = { isAnyHost: true }
      const page = diaspora.pages.readUrl(value, options)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(diaspora.pages, [value, key, params], true, { isAnyHost: true })
      })
    })
  })
})
