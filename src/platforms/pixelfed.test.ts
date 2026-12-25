import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { pixelfed } from './pixelfed.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/alice-x',
    'user',
    { username: 'alice-x', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/bob.photo',
    'user',
    { username: 'bob.photo', scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Users/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/p/12345',
  'https://example.com/p/alice/123',
  'https://example.com/',
]

const feedPageCases: Array<PageCase> = [
  [
    'https://example.com/users/alice.atom',
    'user',
    {
      username: 'alice',
      scheme: 'https',
      host: 'example.com',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/users/alice.atom', 'https://example.com/users/alice'],
]

describe('pixelfed', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on an instance, which nothing in the URL names', () => {
      const value = 'https://example.com/users/alice.atom'

      expect(pixelfed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/alice'

      expect(pixelfed.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the instance of a profile page', () => {
      const value = 'https://example.com/alice'
      const params = { username: 'alice' }
      const expected = 'https://example.com/users/alice.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the posts feed of the user a profile page names', () => {
      const value = 'https://example.com/@alice'
      const page = pixelfed.pages.readUrl(value, { isAnyHost: true })
      const expected = 'https://example.com/users/alice.atom'

      expect(pixelfed.feeds.getFeedUrl('posts', { values: page?.values ?? {} })).toBe(expected)
    })

    it('should keep the scheme of an http instance', () => {
      const value = 'http://example.com/users/alice'
      const params = { username: 'alice' }
      const expected = 'http://example.com/users/alice.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep a dot in the username', () => {
      const value = 'https://example.com/bob.photo'
      const params = { username: 'bob.photo' }
      const expected = 'https://example.com/users/bob.photo.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on an instance', () => {
      const value = 'http://example.com/users/alice.atom'

      expect(getMainFeedUrl(value, [pixelfed])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(pixelfed.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expect(pixelfed.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Users/alice'
      const options = { base: [] }
      const page = pixelfed.pages.readUrl(value, options)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      expectRead(pixelfed.pages, [value, key, params], false, { base: [] })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(pixelfed.pages.readUrl(value, options)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          expectRead(pixelfed.pages, [value, key, params], true, { base: [] })
        },
      )
    })
  })
})
