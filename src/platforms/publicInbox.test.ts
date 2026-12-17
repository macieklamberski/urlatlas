import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { publicInbox } from './publicInbox.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://lore.kernel.org/example/new.atom', { key: 'public-inbox:messages' }],
  ['http://lore.kernel.org/example/new.atom', { key: 'public-inbox:messages' }],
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

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://lore.kernel.org/example/new.atom', 'http://lore.kernel.org/example/new.atom'],
  [
    'http://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom',
    'http://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom',
  ],
]

const feedLeftAloneUrls = ['https://lore.kernel.org/example/new.atom/']

const pageCases: Array<PageCase> = [
  ['https://lore.kernel.org/linux-pci/', 'inbox', { inbox: 'linux-pci' }],
  ['https://lore.kernel.org/example/lists/', 'inbox', { inbox: 'example' }],
  ['https://lore.kernel.org/linux-pci/?q=x', 'inbox', { inbox: 'linux-pci' }],
  [
    'https://lore.kernel.org/all/20200511194017.313c2881@xps13/T/',
    'message',
    { inbox: 'all', messageId: '20200511194017.313c2881@xps13' },
  ],
  ['https://lore.kernel.org/linux-pci/_/text/help/', 'inbox', { inbox: 'linux-pci' }],
]

const refusedPageValues: Array<string> = [
  'https://lore.kernel.org/',
  'https://lore.kernel.org/lists.html',
  'https://list.orgmode.org/',
  'not-a-url',
]

describe('publicInbox', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(publicInbox, [value, expected], false)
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
  })

  describe('getFeedUrl', () => {
    it('should build the messages feed of a lore.kernel.org inbox', () => {
      const value = { inbox: 'example' }
      const expected = 'https://lore.kernel.org/example/new.atom'

      expect(publicInbox.feeds.getFeedUrl('messages', { values: value })).toBe(expected)
    })

    it('should build the thread feed of a lore.kernel.org message', () => {
      const value = {
        inbox: 'example',
        messageId: '20260101000000.12345-1-alice@example.com',
      }
      const expected =
        'https://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom'

      expect(publicInbox.feeds.getFeedUrl('thread', { values: value })).toBe(expected)
    })

    it('should encode a slash in a message id', () => {
      const value = {
        inbox: 'example',
        messageId: 'alice/example/issues/1/12345@github.com',
      }
      const expected =
        'https://lore.kernel.org/example/alice%2Fexample%2Fissues%2F1%2F12345@github.com/t.atom'

      expect(publicInbox.feeds.getFeedUrl('thread', { values: value })).toBe(expected)
    })

    it('should build the messages feed under an inbox root', () => {
      const value = {
        scheme: 'https',
        host: 'lore.example.org',
        base: ['example'],
      }
      const expected = 'https://lore.example.org/example/new.atom'

      expect(publicInbox.feeds.getFeedUrl('messages', { values: value })).toBe(expected)
    })

    it('should build the messages feed under a two-level inbox root', () => {
      const value = {
        scheme: 'https',
        host: 'lore.kernel.org',
        base: ['example', 'lists'],
      }
      const expected = 'https://lore.kernel.org/example/lists/new.atom'

      expect(publicInbox.feeds.getFeedUrl('messages', { values: value })).toBe(expected)
    })

    it('should build the thread feed under an inbox root over http', () => {
      const value = {
        scheme: 'http',
        host: 'lore.example.org',
        base: ['example'],
        messageId: '20260101000000.12345-1-alice@example.com',
      }
      const expected =
        'http://lore.example.org/example/20260101000000.12345-1-alice@example.com/t.atom'

      expect(publicInbox.feeds.getFeedUrl('thread', { values: value })).toBe(expected)
    })

    it('should return undefined for the messages feed without an inbox or a root', () => {
      const value = {}

      expect(publicInbox.feeds.getFeedUrl('messages', { values: value })).toBeUndefined()
    })

    it('should return undefined for the thread feed without a message id', () => {
      const value = {
        scheme: 'https',
        host: 'lore.example.org',
        base: ['example'],
      }

      expect(publicInbox.feeds.getFeedUrl('thread', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the messages feed under the inbox root of a message page', () => {
      const value = 'https://lore.example.org/example/20260101000000.12345-1-alice@example.com/'
      const params = {
        scheme: 'https',
        host: 'lore.example.org',
        base: ['example'],
      }
      const expected = 'https://lore.example.org/example/new.atom'
      const pageFeeds = publicInbox.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('messages', { values: params })).toBe(expected)
    })

    it('should build the thread feed under the scheme of a lore.kernel.org page over http', () => {
      const value = 'http://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/'
      const params = {
        scheme: 'http',
        host: 'lore.kernel.org',
        base: ['example'],
        messageId: '20260101000000.12345-1-alice@example.com',
      }
      const expected =
        'http://lore.kernel.org/example/20260101000000.12345-1-alice@example.com/t.atom'
      const pageFeeds = publicInbox.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('thread', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [publicInbox])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(publicInbox, [value, expected], false)
    })

    it('should keep a messages feed already on its main URL', () => {
      const value = 'https://lore.kernel.org/example/new.atom'

      expect(getMainFeedUrl(value, [publicInbox])).toBe(value)
    })

    it('should return undefined for the inbox feed of a self-hosted inbox over http', () => {
      const value = 'http://lore.example.org/example/new.atom'

      expect(getMainFeedUrl(value, [publicInbox])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(publicInbox.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(publicInbox.pages.readUrl(value)).toBeUndefined()
    })

    it('should read the inbox of a self-hosted page under the folder given', () => {
      const value = 'https://mirror.b10c.me/lists/bitcoindev/'
      const expected = {
        scheme: 'https',
        host: 'mirror.b10c.me',
        base: ['lists', 'bitcoindev'],
      }
      const page = publicInbox.pages.readUrl(value, { base: ['lists', 'bitcoindev'] })

      expect(page?.key).toBe('inbox')
      expect(page?.values).toEqual(expected)
    })

    it('should read the message of an inbox at the root of a host', () => {
      const value = 'https://list.orgmode.org/87bj9ct0ci.fsf@icloud.com/'
      const expected = {
        scheme: 'https',
        host: 'list.orgmode.org',
        messageId: '87bj9ct0ci.fsf@icloud.com',
      }
      const page = publicInbox.pages.readUrl(value, { base: [] })

      expect(page?.key).toBe('message')
      expect(page?.values).toEqual(expected)
    })

    it('should decode the escaped slashes of a message id under the folder given', () => {
      const value =
        'https://inbox.example.com/example-mode/alice%2Fsnakemake-mode%2Fissues%2F11%2F211507107@github.com/'
      const expected = {
        scheme: 'https',
        host: 'inbox.example.com',
        base: ['example-mode'],
        messageId: 'alice/snakemake-mode/issues/11/211507107@github.com',
      }
      const page = publicInbox.pages.readUrl(value, { base: ['example-mode'] })

      expect(page?.key).toBe('message')
      expect(page?.values).toEqual(expected)
    })

    it('should read a segment without an @ after the folder as the inbox', () => {
      const value = 'https://lore.barebox.org/barebox/_/text/color/'
      const page = publicInbox.pages.readUrl(value, { base: ['barebox'] })

      expect(page?.key).toBe('inbox')
    })

    it('should read the folder of an inbox from its help page on any host', () => {
      const value = 'https://example.org/lists/emacs/_/text/help/'
      const expected = {
        scheme: 'https',
        host: 'example.org',
        base: ['lists', 'emacs'],
      }
      const page = publicInbox.pages.readUrl(value, { isAnyHost: true })

      expect(page?.key).toBe('help')
      expect(page?.values).toEqual(expected)
    })

    it('should read the help page of an inbox at the root of a host on any host', () => {
      const value = 'https://example.org/_/text/help'
      const expected = {
        scheme: 'https',
        host: 'example.org',
      }
      const page = publicInbox.pages.readUrl(value, { isAnyHost: true })

      expect(page?.key).toBe('help')
      expect(page?.values).toEqual(expected)
    })

    it('should return undefined for a file as the folder', () => {
      const value = 'https://list.orgmode.org/lists.html'

      expect(publicInbox.pages.readUrl(value, { base: ['lists.html'] })).toBeUndefined()
    })

    it('should build an inbox on lore.kernel.org with its trailing slash', () => {
      const value = { inbox: 'barebox' }
      const expected = 'https://lore.kernel.org/barebox/'

      expect(publicInbox.pages.buildUrl('inbox', value)).toBe(expected)
    })

    it('should build an inbox in a folder with its trailing slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['barebox'],
      }
      const expected = 'https://example.org/barebox/'

      expect(publicInbox.pages.buildUrl('inbox', value)).toBe(expected)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/_/Text/help'
      const options = { isAnyHost: true }
      const page = publicInbox.pages.readUrl(value, options)

      expect(page?.key).toBe('help')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
