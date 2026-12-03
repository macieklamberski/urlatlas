import { describe, expect, it } from 'bun:test'
import type { FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { odysee } from './odysee.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://odysee.com/$/rss/@alice:5', { key: 'odysee:videos' }],
  [
    'https://odysee.com/$/rss/@BobExample:0a1b2c3d4e5f60718293a4b5c6d7e8f901234567',
    { key: 'odysee:videos' },
  ],
  ['https://odysee.com/$/rss/@alice.example:5', { key: 'odysee:videos' }],
  ['https://odysee.com/$/rss/@CarolAsociaci%C3%B3n:6', { key: 'odysee:videos' }],
  ['http://odysee.com/$/rss/@alice.example:5', { key: 'odysee:videos' }],
  [
    'https://odysee.com/$/rss/@alice/3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
    { key: 'odysee:videos' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.odysee.com/$/rss/@alice.example:5', { key: 'odysee:videos' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://odysee.com/$/rss/@alice/3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
    'https://odysee.com/$/rss/@alice:3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
  ],
  ['http://odysee.com/$/rss/@alice.example:5', 'https://odysee.com/$/rss/@alice.example:5'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.odysee.com/$/rss/@alice/3f', 'https://odysee.com/$/rss/@alice:3f'],
  ['https://www.odysee.com/$/rss/@alice.example:5', 'https://odysee.com/$/rss/@alice.example:5'],
]

const pageCases: Array<PageCase> = [
  ['https://odysee.com/@alice:f', 'channel', { name: 'alice', claimId: 'f' }],
  ['https://odysee.com/@alice', 'channel', { name: 'alice' }],
  ['https://odysee.com/@lbry:3f/some-video:abc', 'channel', { name: 'lbry', claimId: '3f' }],
  ['https://odysee.com/@Alice:F', 'channel', { name: 'Alice', claimId: 'F' }],
  ['https://odysee.com/@%C3%A9lise', 'channel', { name: 'élise' }],
  ['https://odysee.com/@%C3%A9lise:3f', 'channel', { name: 'élise', claimId: '3f' }],
  ['https://odysee.com/@news%23daily:3f', 'channel', { name: 'news#daily', claimId: '3f' }],
  ['https://odysee.com/%40bob%3A0', 'channel', { name: 'bob', claimId: '0' }],
  ['https://odysee.com/@%E0%A4%A', 'channel', { name: '%E0%A4%A' }],
  [
    'https://odysee.com/@lbry:3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
    'channel',
    { name: 'lbry', claimId: '3fda836a92faaceedfe398225fb9b2ee2ed1f01a' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.odysee.com/@lbry:3f', 'channel', { name: 'lbry', claimId: '3f' }],
]

const refusedPageValues: Array<string> = [
  'https://odysee.com/@lbry:3g',
  'https://odysee.com/$/discover',
  'https://odysee.com/hello-world:a',
  'https://odysee.com/',
  'https://example.com/@alice:f',
  'https://example.com',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://odysee.com/$/embed/@corbettreport:0/webb-repersoning:7',
    'video',
    { channel: '@corbettreport:0', claim: 'webb-repersoning:7' },
  ],
  [
    'https://odysee.com/$/embed/@corbettreport/webb-repersoning',
    'video',
    { channel: '@corbettreport', claim: 'webb-repersoning' },
  ],
  [
    'https://odysee.com/$/embed/@Impfschaden.info:0/spirit-of-health-2015-impfen,-ja-oder:0',
    'video',
    { channel: '@Impfschaden.info:0', claim: 'spirit-of-health-2015-impfen,-ja-oder:0' },
  ],
  [
    'https://odysee.com/$/embed/webb-repersoning:7',
    'video',
    { name: 'webb-repersoning', claimId: '7' },
  ],
  ['https://odysee.com/$/embed/webb-repersoning', 'video', { claim: 'webb-repersoning' }],
  ['https://odysee.com/$/embed/@corbettreport', 'video', { claim: '@corbettreport' }],
  [
    'https://odysee.com/$/embed/webb-repersoning/7',
    'video',
    { host: 'odysee.com', name: 'webb-repersoning', claimId: '7', scheme: 'https' },
  ],
  [
    'https://lbry.tv/$/embed/webb-repersoning/7',
    'video',
    { host: 'lbry.tv', name: 'webb-repersoning', claimId: '7', scheme: 'https' },
  ],
  [
    'https://open.lbry.com/$/embed/webb-repersoning/7',
    'video',
    { host: 'open.lbry.com', name: 'webb-repersoning', claimId: '7', scheme: 'https' },
  ],
  ['https://odysee.com/$/embed/webb%20talk:7', 'video', { name: 'webb talk', claimId: '7' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.odysee.com/$/embed/webb-repersoning:7',
    'video',
    { name: 'webb-repersoning', claimId: '7' },
  ],
  [
    'https://odysee.com/$/embed/webb-repersoning:7/',
    'video',
    { name: 'webb-repersoning', claimId: '7' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://odysee.com/$/embed/corbettreport:0/webb-repersoning:7',
  'https://odysee.com/$/embed/@corbettreport:0/webb-repersoning:zz',
  'https://odysee.com/$/embed/@corbettreport:0/webb-repersoning:7/extra:1',
  'https://odysee.com/$/download/vinnie-paz-on-the-rockefellers/7',
  'https://odysee.com/x/embed/webb-repersoning:7',
  'https://odysee.com/webb-repersoning:7',
  'https://odysee.com/$/signin',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://odysee.com/$/embed/@AldebaranVideo:b/Jorge-Katar-Race-and-Reason:f?r=3C8TK1mXmpDyhxa88xE22aLhsdpQwK49',
    'https://odysee.com/$/embed/@AldebaranVideo:b/Jorge-Katar-Race-and-Reason:f',
  ],
  [
    'https://odysee.com/$/embed/webb-repersoning/7?sunset=lbrytv',
    'https://odysee.com/$/embed/webb-repersoning:7',
  ],
  ['https://lbry.tv/$/embed/webb-repersoning/7', 'https://odysee.com/$/embed/webb-repersoning:7'],
  [
    'https://open.lbry.com/$/embed/webb-repersoning/7',
    'https://odysee.com/$/embed/webb-repersoning:7',
  ],
  ['https://odysee.com/$/embed/@corbettreport', 'https://odysee.com/$/embed/@corbettreport'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.odysee.com/$/embed/webb-repersoning:7',
    'https://odysee.com/$/embed/webb-repersoning:7',
  ],
  [
    'https://odysee.com/$/embed/webb-repersoning:7/',
    'https://odysee.com/$/embed/webb-repersoning:7',
  ],
]

describe('odysee', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(odysee, [value, expected], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://odysee.com/@alice.example:5'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a claim ID', () => {
      const value = 'https://odysee.com/$/rss/@alice.example'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without the @ of a channel', () => {
      const value = 'https://odysee.com/$/rss/alice:5'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/$/rss/@alice.example:5'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a claim ID in uppercase hex', () => {
      const value = 'https://odysee.com/$/rss/@alice:3F'
      const expected: FeedHint = { key: 'odysee:videos' }

      expect(odysee.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = 'https://odysee.com/$/rss/@alice:3g'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a claim ID that is not hex in its own path segment', () => {
      const value = 'https://odysee.com/$/rss/@alice/3g'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a second colon after the channel name', () => {
      const value = 'https://odysee.com/$/rss/@alice:5:6'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(odysee, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(odysee, [value, expected], false)
    })

    it('should keep a feed already on odysee.com with a colon claim ID', () => {
      const value = 'https://odysee.com/$/rss/@alice.example:5'

      expect(getMainFeedUrl(value, [odysee])).toBe(value)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.odysee.com/@alice.example:5'

      expect(getMainFeedUrl(value, [odysee])).toBeUndefined()
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = 'https://www.odysee.com/$/rss/@alice/3g'

      expect(getMainFeedUrl(value, [odysee])).toBeUndefined()
    })

    it('should return undefined for a second colon after the channel name', () => {
      const value = 'https://www.odysee.com/$/rss/@alice:5:6'

      expect(getMainFeedUrl(value, [odysee])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(odysee, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the videos feed of a channel with its claim ID', () => {
      const value = odysee.feeds.getFeedUrl('videos', { values: { name: 'alice', claimId: 'f' } })
      const expected = 'https://odysee.com/$/rss/@alice:f'

      expect(value).toBe(expected)
    })

    it('should percent-encode a non-ASCII channel name', () => {
      const value = odysee.feeds.getFeedUrl('videos', { values: { name: 'élise', claimId: '3f' } })
      const expected = 'https://odysee.com/$/rss/@%C3%A9lise:3f'

      expect(value).toBe(expected)
    })

    it('should encode a hash in a channel name', () => {
      const value = odysee.feeds.getFeedUrl('videos', {
        values: { name: 'news#daily', claimId: '3f' },
      })
      const expected = 'https://odysee.com/$/rss/@news%23daily:3f'

      expect(value).toBe(expected)
    })

    it('should return undefined for a videos feed without a claim ID', () => {
      const value = odysee.feeds.getFeedUrl('videos', { values: { name: 'alice' } })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = odysee.feeds.getFeedUrl('videos', { values: { name: 'alice', claimId: '3g' } })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a colon in a channel name', () => {
      const value = odysee.feeds.getFeedUrl('videos', { values: { name: 'alice:5', claimId: '6' } })

      expect(value).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should list the spelling with the claim ID as its own path segment', () => {
      const value = odysee.feeds.getFeedSpellings('videos', {
        values: { name: 'alice', claimId: 'f' },
      })
      const expected: FeedSpellings = {
        uri: ['https://odysee.com/$/rss/@alice:f', 'https://odysee.com/$/rss/@alice/f'],
        hint: { key: 'odysee:videos' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(odysee.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(odysee.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(odysee.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(odysee.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(odysee.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(odysee.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(odysee.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(odysee.embeds, [value, expected], true)
      })
    })
  })
})
