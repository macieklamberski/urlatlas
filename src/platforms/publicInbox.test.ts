import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { publicInbox } from './publicInbox.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://lore.kernel.org/example/new.atom', { key: 'public-inbox:messages' }],
  ['http://lore.kernel.org/example/new.atom', { key: 'public-inbox:messages' }],
  ['https://lore.kernel.org/example/new.atom/', { key: 'public-inbox:messages' }],
  [
    'https://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom',
    { key: 'public-inbox:thread' },
  ],
  [
    'http://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom',
    { key: 'public-inbox:thread' },
  ],
  [
    'https://lore.kernel.org/example/alice%2Fexample%2Fissues%2F1%2F12345@github.com/t.atom',
    { key: 'public-inbox:thread' },
  ],
  [
    'https://lore.kernel.org/example/=%3Futf-8%3Fq%3F=3C12345=2Egit=2Ealice=40example=2Ecom=3E%3F=/t.atom',
    { key: 'public-inbox:thread' },
  ],
]

const mainUrlCases: Array<[string, string]> = [
  ['http://lore.kernel.org/example/new.atom', 'https://lore.kernel.org/example/new.atom'],
  [
    'http://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom',
    'https://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom',
  ],
]

describe('publicInbox', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(publicInbox.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an inbox page', () => {
      const value = 'https://lore.kernel.org/example/'

      expect(publicInbox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a message page', () => {
      const value = 'https://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/'

      expect(publicInbox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed at the root of lore.kernel.org', () => {
      const value = 'https://lore.kernel.org/new.atom'

      expect(publicInbox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the inbox feed of a self-hosted inbox', () => {
      const value = 'https://lore.example.org/example/new.atom'

      expect(publicInbox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the thread feed of a self-hosted inbox', () => {
      const value =
        'https://lore.example.org/example/20260101000000.12345-1-alice@example.com/t.atom'

      expect(publicInbox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the messages hint for an inbox with a dot in its name', () => {
      const value = 'https://lore.kernel.org/example.lists/new.atom'
      const expected: FeedHint = { key: 'public-inbox:messages' }

      expect(publicInbox.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a messages feed path under a file at the root', () => {
      const value = 'https://lore.kernel.org/index.html/new.atom'

      expect(publicInbox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a thread feed path under a file at the root', () => {
      const value =
        'https://lore.kernel.org/robots.txt/20260101000000.12345-1-alice@example.com/t.atom'

      expect(publicInbox.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the messages feed of a lore.kernel.org inbox', () => {
      const value = { inbox: 'example' }
      const expected = 'https://lore.kernel.org/example/new.atom'

      expect(publicInbox.feeds.getFeedUrl('messages', value)).toBe(expected)
    })

    it('should build the thread feed of a lore.kernel.org message', () => {
      const value = {
        inbox: 'example',
        messageId: '20260101000000.12345-1-alice@example.com',
      }
      const expected =
        'https://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom'

      expect(publicInbox.feeds.getFeedUrl('thread', value)).toBe(expected)
    })

    it('should encode a slash in a message id', () => {
      const value = {
        inbox: 'example',
        messageId: 'alice/example/issues/1/12345@github.com',
      }
      const expected =
        'https://lore.kernel.org/example/alice%2Fexample%2Fissues%2F1%2F12345@github.com/t.atom'

      expect(publicInbox.feeds.getFeedUrl('thread', value)).toBe(expected)
    })

    it('should build the messages feed under an inbox root', () => {
      const value = { root: 'https://lore.example.org/example/' }
      const expected = 'https://lore.example.org/example/new.atom'

      expect(publicInbox.feeds.getFeedUrl('messages', value)).toBe(expected)
    })

    it('should build the messages feed under a two-level inbox root', () => {
      const value = { root: 'https://lore.kernel.org/example/lists/' }
      const expected = 'https://lore.kernel.org/example/lists/new.atom'

      expect(publicInbox.feeds.getFeedUrl('messages', value)).toBe(expected)
    })

    it('should build the thread feed under an inbox root over http', () => {
      const value = {
        root: 'http://lore.example.org/example/',
        messageId: '20260101000000.12345-1-alice@example.com',
      }
      const expected =
        'http://lore.example.org/example/20260101000000.12345-1-alice@example.com/t.atom'

      expect(publicInbox.feeds.getFeedUrl('thread', value)).toBe(expected)
    })

    it('should return undefined for the messages feed without an inbox or a root', () => {
      const value = {}

      expect(publicInbox.feeds.getFeedUrl('messages', value)).toBeUndefined()
    })

    it('should return undefined for the thread feed without a message id', () => {
      const value = { root: 'https://lore.example.org/example/' }

      expect(publicInbox.feeds.getFeedUrl('thread', value)).toBeUndefined()
    })

    it('should return undefined for the messages feed of a file at the root', () => {
      const value = { inbox: 'index.html' }

      expect(publicInbox.feeds.getFeedUrl('messages', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the messages feed under the inbox root of a message page', () => {
      const value = 'https://lore.example.org/example/20260101000000.12345-1-alice@example.com/'
      const params = { root: 'https://lore.example.org/example/' }
      const expected = 'https://lore.example.org/example/new.atom'
      const pageFeeds = publicInbox.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('messages', params)).toBe(expected)
    })

    it('should build the thread feed under the scheme of a lore.kernel.org page over http', () => {
      const value = 'http://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/'
      const params = {
        root: 'http://lore.kernel.org/example/',
        messageId: '20260101000000.12345-1-alice@example.com',
      }
      const expected =
        'http://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom'
      const pageFeeds = publicInbox.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('thread', params)).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [publicInbox])).toBe(expected)
    })

    it('should return undefined for a messages feed already on its main URL', () => {
      const value = 'https://lore.kernel.org/example/new.atom'

      expect(getMainFeedUrl(value, [publicInbox])).toBeUndefined()
    })

    it('should return undefined for a messages feed path under a file at the root', () => {
      const value = 'http://lore.kernel.org/index.html/new.atom'

      expect(getMainFeedUrl(value, [publicInbox])).toBeUndefined()
    })

    it('should return undefined for the inbox feed of a self-hosted inbox over http', () => {
      const value = 'http://lore.example.org/example/new.atom'

      expect(getMainFeedUrl(value, [publicInbox])).toBeUndefined()
    })
  })
})
