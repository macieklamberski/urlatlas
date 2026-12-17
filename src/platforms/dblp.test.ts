import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { dblp } from './dblp.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://dblp.org/feed/streams/conf/igarss.rss', { key: 'dblp:venue' }],
  ['https://dblp.org/feed/streams/journals/csur.rss', { key: 'dblp:venue' }],
  ['https://dblp.org/pid/10/3248.rss', { key: 'dblp:person' }],
  ['https://dblp.org/feed/new.rss', { key: 'dblp:updates' }],
  ['https://dblp.org/feed/', { key: 'dblp:updates' }],
  ['http://dblp.org/feed/new.rss', { key: 'dblp:updates' }],
  ['https://dblp.uni-trier.de/pid/10/3248.rss', { key: 'dblp:person' }],
  ['https://dblp.uni-trier.de/feed/streams/conf/igarss.rss', { key: 'dblp:venue' }],
  ['https://dblp.uni-trier.de/feed/new.rss', { key: 'dblp:updates' }],
  ['http://dblp.uni-trier.de/pid/10/3248.rss', { key: 'dblp:person' }],
  ['https://dblp.uni-trier.de/feed/', { key: 'dblp:updates' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.dblp.org/feed/new.rss', { key: 'dblp:updates' }],
  ['https://www.dblp.uni-trier.de/feed/new.rss', { key: 'dblp:updates' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://dblp.org/feed/', 'https://dblp.org/feed/new.rss'],
  ['http://dblp.org/feed/new.rss', 'http://dblp.org/feed/new.rss'],
  ['http://dblp.org/pid/10/3248.rss', 'http://dblp.org/pid/10/3248.rss'],
  ['https://dblp.uni-trier.de/pid/10/3248.rss', 'https://dblp.org/pid/10/3248.rss'],
  [
    'https://dblp.uni-trier.de/feed/streams/conf/igarss.rss',
    'https://dblp.org/feed/streams/conf/igarss.rss',
  ],
  ['https://dblp.uni-trier.de/feed/', 'https://dblp.org/feed/new.rss'],
  ['http://dblp.uni-trier.de/pid/10/3248.rss', 'http://dblp.org/pid/10/3248.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.dblp.org/feed/new.rss', 'https://dblp.org/feed/new.rss'],
  ['https://www.dblp.uni-trier.de/feed/new.rss', 'https://dblp.org/feed/new.rss'],
]

const feedMainUrls = [
  'https://dblp.org/feed/streams/conf/igarss.rss',
  'https://dblp.org/pid/10/3248.rss',
  'https://dblp.org/feed/new.rss',
]

const feedLeftAloneUrls = [
  'https://dblp.org/feed/streams/series/lncs.rss',
  'https://dblp.org/pid/10/3248.html',
  'https://example.com/feed/new.rss',
]

const pageCases: Array<PageCase> = [
  ['https://dblp.org/rec/conf/igarss/HuTJZY23', 'venue', { type: 'conf', venue: 'igarss' }],
  [
    'https://dblp.org/rec/journals/csur/McCanneBKACHMRRSSTWW99',
    'venue',
    { type: 'journals', venue: 'csur' },
  ],
  ['https://dblp.org/db/conf/rss/', 'venue', { type: 'conf', venue: 'rss' }],
  ['https://dblp.org/db/conf/igarss/igarss2023.html', 'venue', { type: 'conf', venue: 'igarss' }],
  ['https://dblp.org/streams/conf/igarss', 'venue', { type: 'conf', venue: 'igarss' }],
  ['https://dblp.org/pid/10/3248.html', 'person', { group: '10', personId: '3248' }],
  [
    'https://dblp.org/pid/10/3248',
    'person',
    { host: 'dblp.org', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.org/pid/10/3248.xml',
    'person',
    { host: 'dblp.org', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.org/pid/10/3248.bib',
    'person',
    { host: 'dblp.org', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.org/pid/10/3248.ttl',
    'person',
    { host: 'dblp.org', group: '10', personId: '3248', scheme: 'https' },
  ],
  ['https://dblp.org/db/series/lncs/index.html', 'home', {}],
  ['https://dblp.org/db/conf/index.html', 'home', {}],
  ['https://dblp.org/Rec/Conf/igarss/HuTJZY23', 'home', {}],
  ['https://dblp.org/DB/Conf/igarss/index.html', 'home', {}],
  ['https://dblp.org/', 'home', {}],
  [
    'https://dblp.uni-trier.de/pid/10/3248.html',
    'person',
    { host: 'dblp.uni-trier.de', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.uni-trier.de/pid/10/3248',
    'person',
    { host: 'dblp.uni-trier.de', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.uni-trier.de/db/conf/igarss/',
    'venue',
    { host: 'dblp.uni-trier.de', type: 'conf', venue: 'igarss', scheme: 'https' },
  ],
  [
    'https://dblp.uni-trier.de/rec/conf/igarss/HuTJZY23',
    'venue',
    { host: 'dblp.uni-trier.de', type: 'conf', venue: 'igarss', scheme: 'https' },
  ],
  [
    'https://dblp.uni-trier.de/streams/conf/igarss',
    'venue',
    { host: 'dblp.uni-trier.de', type: 'conf', venue: 'igarss', scheme: 'https' },
  ],
  ['https://dblp.uni-trier.de/', 'home', { host: 'dblp.uni-trier.de', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.dblp.org/pid/10/3248.html', 'person', { group: '10', personId: '3248' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/rec/conf/igarss/HuTJZY23',
  'not-a-url',
]

describe('dblp', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(dblp, [value, expected], false)
    })

    it('should return undefined for a series stream feed', () => {
      const value = 'https://dblp.org/feed/streams/series/lncs.rss'

      expect(dblp.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a person page', () => {
      const value = 'https://dblp.org/pid/10/3248.html'

      expect(dblp.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(dblp, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a conference', () => {
      const value = {
        type: 'conf',
        venue: 'igarss',
      }
      const expected = 'https://dblp.org/feed/streams/conf/igarss.rss'

      expect(dblp.feeds.getFeedUrl('venue', { values: value })).toBe(expected)
    })

    it('should build the feed of a journal', () => {
      const value = {
        type: 'journals',
        venue: 'csur',
      }
      const expected = 'https://dblp.org/feed/streams/journals/csur.rss'

      expect(dblp.feeds.getFeedUrl('venue', { values: value })).toBe(expected)
    })

    it('should return undefined for a series', () => {
      const value = {
        type: 'series',
        venue: 'lncs',
      }

      expect(dblp.feeds.getFeedUrl('venue', { values: value })).toBeUndefined()
    })

    it('should build the feed of a person', () => {
      const value = {
        group: '10',
        personId: '3248',
      }
      const expected = 'https://dblp.org/pid/10/3248.rss'

      expect(dblp.feeds.getFeedUrl('person', { values: value })).toBe(expected)
    })

    it('should build the updates feed', () => {
      const expected = 'https://dblp.org/feed/new.rss'

      expect(dblp.feeds.getFeedUrl('updates')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(dblp, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(dblp, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [dblp])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(dblp, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(dblp.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(dblp.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(dblp.pages, [value, key, params], true)
      })
    })
  })
})
