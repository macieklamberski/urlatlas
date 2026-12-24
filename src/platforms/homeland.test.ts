import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { homeland } from './homeland.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/topics/node12',
    'node',
    { node: '12', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/topics', 'topics', { scheme: 'https', host: 'example.com' }],
  ['https://example.org/topics', 'topics', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/topics/node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/topics/node41x', 'topics', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/', 'topics', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/topics/feed', 'topics', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/h_minghe',
    'user',
    { username: 'h_minghe', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/nine/feed',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/nine/topics',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/nine/replies',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/nine/favorites',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/nine/followers',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/nine/following',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/wiki/about', 'topics', { scheme: 'https', host: 'example.org' }],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  ['https://example.org/nine/', 'user', { username: 'nine', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/nine/feed/',
    'user',
    { username: 'nine', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/topics/Node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/Topics/node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
]

describe('homeland', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a topics feed, which nothing in the URL names', () => {
      const value = 'https://example.org/topics/feed'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node feed, which nothing in the URL names', () => {
      const value = 'https://example.org/topics/node41/feed'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topics page', () => {
      const value = 'https://example.org/topics'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the topics feed on the forum of a page', () => {
      const value = 'https://example.org/topics'
      const expected = 'https://example.org/topics/feed'
      const pageFeeds = homeland.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topics')).toBe(expected)
    })

    it('should build the feed of a node on the forum of a page', () => {
      const value = 'https://example.org/topics/node41'
      const params = { node: '41' }
      const expected = 'https://example.org/topics/node41/feed'
      const pageFeeds = homeland.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('node', { values: params })).toBe(expected)
    })

    it('should build the feed of the user a page names', () => {
      const value = 'https://example.org/jelly-g'
      const page = homeland.pages.readUrl(value, { isAnyHost: true })
      const expected = 'https://example.org/jelly-g/feed'

      expect(homeland.feeds.getFeedUrl('user', { values: page?.values ?? {} })).toBe(expected)
    })

    it('should keep the scheme of an http forum', () => {
      const value = 'http://example.org/topics/node41'
      const expected = 'http://example.org/topics/feed'
      const pageFeeds = homeland.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topics')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a topics feed on a forum', () => {
      const value = 'http://example.org/topics/feed'

      expect(getMainFeedUrl(value, [homeland])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(homeland.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Topics/node12'
      const options = { isAnyHost: true }
      const page = homeland.pages.readUrl(value, options)

      expect(page?.key).toBe('node')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          expectRead(homeland.pages, [value, key, params], true, { isAnyHost: true })
        },
      )
    })
  })
})
