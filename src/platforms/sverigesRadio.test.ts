import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { sverigesRadio } from './sverigesRadio.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://api.sr.se/api/rss/program/12345', { key: 'sveriges-radio:program' }],
  ['https://api.sr.se/api/rss/program/12345?format=145', { key: 'sveriges-radio:program-format' }],
  ['https://public-api.sr.se/rss/example-program', { key: 'sveriges-radio:program' }],
  ['https://api.sr.se/api/rss/pod/12345', { key: 'sveriges-radio:program' }],
  ['https://api.sr.se/api/rss/pod/itunes/12345', { key: 'sveriges-radio:program' }],
  ['http://api.sr.se/api/rss/pod/itunes/12345', { key: 'sveriges-radio:program' }],
  ['https://api.sr.se/api/rss/group/12345', { key: 'sveriges-radio:group' }],
  ['https://api.sr.se/api/rss/traffic/12345', { key: 'sveriges-radio:traffic' }],
  ['http://api.sr.se/api/rss/traffic/12345', { key: 'sveriges-radio:traffic' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://api.sr.se/api/rss/program/12345', 'https://api.sr.se/api/rss/program/12345'],
  ['http://api.sr.se/api/rss/pod/itunes/12345', 'https://api.sr.se/api/rss/pod/itunes/12345'],
  ['http://api.sr.se/api/rss/traffic/12345', 'https://api.sr.se/api/rss/traffic/12345'],
]

const feedLeftAloneUrls = [
  'http://api.sr.se/api/rss/program/12345/',
  'http://api.sr.se/api/rss/program/12345/?format=1',
  'http://public-api.sr.se/rss/example-program/',
]

const pageCases: Array<PageCase> = [
  [
    'https://sverigesradio.se/sida/default.aspx?programid=2519',
    'legacy-program',
    { scheme: 'https', host: 'sverigesradio.se', programId: '2519' },
  ],
  [
    'https://sverigesradio.se/avsnitt?programid=1234',
    'legacy-program',
    { scheme: 'https', host: 'sverigesradio.se', programId: '1234' },
  ],
  [
    'https://www.sverigesradio.se/poddar/p3-dokumentar',
    'program',
    { scheme: 'https', host: 'www.sverigesradio.se', slug: 'p3-dokumentar' },
  ],
  [
    'https://sverigesradio.se/morgonpodden/textarkiv',
    'program',
    { scheme: 'https', host: 'sverigesradio.se', slug: 'morgonpodden' },
  ],
  [
    'https://sverigesradio.se/morgonpodden?programid=abc',
    'program',
    { scheme: 'https', host: 'sverigesradio.se', slug: 'morgonpodden' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://sverigesradio.se/',
  'https://sverigesradio.se/ettan.aspx',
  'https://example.com/ekot',
  'not-a-url',
]

describe('sverigesRadio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = sverigesRadio.feeds.readUrl(value)

      expect(sverigesRadio.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a program page', () => {
      const value = 'https://sverigesradio.se/example-program'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the program feed path on the page host', () => {
      const value = 'https://sverigesradio.se/api/rss/program/12345'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the program feed path without a program id', () => {
      const value = 'https://api.sr.se/api/rss/program'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed kind the table does not hold', () => {
      const value = 'https://api.sr.se/api/rss/channel/12345'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the program id path on public-api.sr.se', () => {
      const value = 'https://public-api.sr.se/api/rss/program/12345'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the program slug path on api.sr.se', () => {
      const value = 'https://api.sr.se/rss/example-program'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/api/rss/program/12345'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a program id that is not digits', () => {
      const value = 'https://api.sr.se/api/rss/program/example-program'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a program id that is not digits under a format', () => {
      const value = 'https://api.sr.se/api/rss/program/example-program?format=145'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast id that is not digits', () => {
      const value = 'https://api.sr.se/api/rss/pod/example-program'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast id that is not digits under /itunes', () => {
      const value = 'https://api.sr.se/api/rss/pod/itunes/example-program'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group id that is not digits', () => {
      const value = 'https://api.sr.se/api/rss/group/example-group'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an area id that is not digits', () => {
      const value = 'https://api.sr.se/api/rss/traffic/example-area'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file on public-api.sr.se', () => {
      const value = 'https://public-api.sr.se/rss/robots.txt'

      expect(sverigesRadio.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the program feed of a program id', () => {
      const value = { programId: '12345' }
      const expected = 'https://api.sr.se/api/rss/program/12345'

      expect(sverigesRadio.feeds.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should build the program feed of a slug', () => {
      const value = { slug: 'example-program' }
      const expected = 'https://public-api.sr.se/rss/example-program'

      expect(sverigesRadio.feeds.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should keep the case of a slug', () => {
      const value = { slug: 'Example-Program' }
      const expected = 'https://public-api.sr.se/rss/Example-Program'

      expect(sverigesRadio.feeds.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should build the program feed of a podcast id', () => {
      const value = { podId: '12345' }
      const expected = 'https://api.sr.se/api/rss/pod/12345'

      expect(sverigesRadio.feeds.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should return undefined for the program feed without an id or a slug', () => {
      const value = {}

      expect(sverigesRadio.feeds.getFeedUrl('program', { values: value })).toBeUndefined()
    })

    it('should build the feed of one format of a program', () => {
      const value = {
        programId: '12345',
        format: '145',
      }
      const expected = 'https://api.sr.se/api/rss/program/12345?format=145'

      expect(sverigesRadio.feeds.getFeedUrl('program-format', { values: value })).toBe(expected)
    })

    it('should return undefined for the program format feed without a format', () => {
      const value = { programId: '12345' }

      expect(sverigesRadio.feeds.getFeedUrl('program-format', { values: value })).toBeUndefined()
    })

    it('should build the feed of a group', () => {
      const value = { groupId: '12345' }
      const expected = 'https://api.sr.se/api/rss/group/12345'

      expect(sverigesRadio.feeds.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should build the traffic feed of an area', () => {
      const value = { areaId: '12345' }
      const expected = 'https://api.sr.se/api/rss/traffic/12345'

      expect(sverigesRadio.feeds.getFeedUrl('traffic', { values: value })).toBe(expected)
    })

    it('should return undefined for a program id that is not digits', () => {
      const value = { programId: 'example-program' }

      expect(sverigesRadio.feeds.getFeedUrl('program', { values: value })).toBeUndefined()
    })

    it('should return undefined for a slug with a dot', () => {
      const value = { slug: 'robots.txt' }

      expect(sverigesRadio.feeds.getFeedUrl('program', { values: value })).toBeUndefined()
    })

    it('should return undefined for a podcast id that is not digits', () => {
      const value = { podId: 'example-program' }

      expect(sverigesRadio.feeds.getFeedUrl('program', { values: value })).toBeUndefined()
    })

    it('should return undefined for a group id that is not digits', () => {
      const value = { groupId: 'example-group' }

      expect(sverigesRadio.feeds.getFeedUrl('group', { values: value })).toBeUndefined()
    })

    it('should return undefined for an area id that is not digits', () => {
      const value = { areaId: 'example-area' }

      expect(sverigesRadio.feeds.getFeedUrl('traffic', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [sverigesRadio])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = sverigesRadio.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [sverigesRadio])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a program feed already on its main URL', () => {
      const value = 'https://api.sr.se/api/rss/program/12345'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBe(value)
    })

    it('should keep a program feed on public-api.sr.se', () => {
      const value = 'https://public-api.sr.se/rss/example-program'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBe(value)
    })

    it('should keep a podcast feed, which is no alias of the program feed', () => {
      const value = 'https://api.sr.se/api/rss/pod/12345'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBe(value)
    })

    it('should return undefined for a program feed over http with a trailing slash', () => {
      const value = 'http://api.sr.se/api/rss/program/12345/'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/api/rss/program/12345'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBeUndefined()
    })

    it('should return undefined for a program id that is not digits', () => {
      const value = 'http://api.sr.se/api/rss/program/example-program'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBeUndefined()
    })

    it('should return undefined for a podcast id that is not digits', () => {
      const value = 'http://api.sr.se/api/rss/pod/itunes/example-program'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBeUndefined()
    })

    it('should return undefined for a group id that is not digits', () => {
      const value = 'http://api.sr.se/api/rss/group/example-group'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBeUndefined()
    })

    it('should return undefined for an area id that is not digits', () => {
      const value = 'http://api.sr.se/api/rss/traffic/example-area'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBeUndefined()
    })

    it('should return undefined for a file on public-api.sr.se', () => {
      const value = 'http://public-api.sr.se/rss/robots.txt'

      expect(getMainFeedUrl(value, [sverigesRadio])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = sverigesRadio.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(sverigesRadio.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.sverigesradio.se/Poddar/p3-dokumentar'
      const page = sverigesRadio.pages.readUrl(value)

      expect(page?.key).toBe('program')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
