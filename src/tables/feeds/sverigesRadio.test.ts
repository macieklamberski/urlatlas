import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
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
  ['http://api.sr.se/api/rss/program/12345', 'http://api.sr.se/api/rss/program/12345'],
  ['http://api.sr.se/api/rss/pod/itunes/12345', 'http://api.sr.se/api/rss/pod/itunes/12345'],
  ['http://api.sr.se/api/rss/traffic/12345', 'http://api.sr.se/api/rss/traffic/12345'],
]

const feedLeftAloneUrls = [
  'http://api.sr.se/api/rss/program/12345/',
  'http://api.sr.se/api/rss/program/12345/?format=1',
  'http://public-api.sr.se/rss/example-program/',
]

describe('sverigesRadio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(sverigesRadio, [value, expected], false)
    })

    it('should return undefined for a program page', () => {
      const value = 'https://sverigesradio.se/example-program'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the program feed path on the page host', () => {
      const value = 'https://sverigesradio.se/api/rss/program/12345'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the program feed path without a program id', () => {
      const value = 'https://api.sr.se/api/rss/program'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed kind the table does not hold', () => {
      const value = 'https://api.sr.se/api/rss/channel/12345'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the program id path on public-api.sr.se', () => {
      const value = 'https://public-api.sr.se/api/rss/program/12345'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the program slug path on api.sr.se', () => {
      const value = 'https://api.sr.se/rss/example-program'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/api/rss/program/12345'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a program id that is not digits', () => {
      const value = 'https://api.sr.se/api/rss/program/example-program'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a program id that is not digits under a format', () => {
      const value = 'https://api.sr.se/api/rss/program/example-program?format=145'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast id that is not digits', () => {
      const value = 'https://api.sr.se/api/rss/pod/example-program'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast id that is not digits under /itunes', () => {
      const value = 'https://api.sr.se/api/rss/pod/itunes/example-program'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group id that is not digits', () => {
      const value = 'https://api.sr.se/api/rss/group/example-group'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an area id that is not digits', () => {
      const value = 'https://api.sr.se/api/rss/traffic/example-area'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file on public-api.sr.se', () => {
      const value = 'https://public-api.sr.se/rss/robots.txt'

      expect(sverigesRadio.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the program feed of a program id', () => {
      const value = { programId: '12345' }
      const expected = 'https://api.sr.se/api/rss/program/12345'

      expect(sverigesRadio.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should build the program feed of a slug', () => {
      const value = { slug: 'example-program' }
      const expected = 'https://public-api.sr.se/rss/example-program'

      expect(sverigesRadio.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should keep the case of a slug', () => {
      const value = { slug: 'Example-Program' }
      const expected = 'https://public-api.sr.se/rss/Example-Program'

      expect(sverigesRadio.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should build the program feed of a podcast id', () => {
      const value = { podId: '12345' }
      const expected = 'https://api.sr.se/api/rss/pod/12345'

      expect(sverigesRadio.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should build the feed of one format of a program', () => {
      const value = {
        programId: '12345',
        format: '145',
      }
      const expected = 'https://api.sr.se/api/rss/program/12345?format=145'

      expect(sverigesRadio.getFeedUrl('program-format', { values: value })).toBe(expected)
    })

    it('should build the feed of a group', () => {
      const value = { groupId: '12345' }
      const expected = 'https://api.sr.se/api/rss/group/12345'

      expect(sverigesRadio.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should build the traffic feed of an area', () => {
      const value = { areaId: '12345' }
      const expected = 'https://api.sr.se/api/rss/traffic/12345'

      expect(sverigesRadio.getFeedUrl('traffic', { values: value })).toBe(expected)
    })

    it('should return undefined for a program id that is not digits', () => {
      const value = { programId: 'example-program' }

      expect(sverigesRadio.getFeedUrl('program', { values: value })).toBeUndefined()
    })

    it('should return undefined for a slug with a dot', () => {
      const value = { slug: 'robots.txt' }

      expect(sverigesRadio.getFeedUrl('program', { values: value })).toBeUndefined()
    })

    it('should return undefined for a podcast id that is not digits', () => {
      const value = { podId: 'example-program' }

      expect(sverigesRadio.getFeedUrl('program', { values: value })).toBeUndefined()
    })

    it('should return undefined for a group id that is not digits', () => {
      const value = { groupId: 'example-group' }

      expect(sverigesRadio.getFeedUrl('group', { values: value })).toBeUndefined()
    })

    it('should return undefined for an area id that is not digits', () => {
      const value = { areaId: 'example-area' }

      expect(sverigesRadio.getFeedUrl('traffic', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(sverigesRadio.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(sverigesRadio, [value, expected], false)
    })

    it('should keep a program feed on public-api.sr.se', () => {
      const value = 'https://public-api.sr.se/rss/example-program'

      expect(sverigesRadio.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a podcast feed, which is no alias of the program feed', () => {
      const value = 'https://api.sr.se/api/rss/pod/12345'

      expect(sverigesRadio.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a program feed over http with a trailing slash', () => {
      const value = 'http://api.sr.se/api/rss/program/12345/'

      expect(sverigesRadio.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/api/rss/program/12345'

      expect(sverigesRadio.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a program id that is not digits', () => {
      const value = 'http://api.sr.se/api/rss/program/example-program'

      expect(sverigesRadio.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a podcast id that is not digits', () => {
      const value = 'http://api.sr.se/api/rss/pod/itunes/example-program'

      expect(sverigesRadio.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a group id that is not digits', () => {
      const value = 'http://api.sr.se/api/rss/group/example-group'

      expect(sverigesRadio.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an area id that is not digits', () => {
      const value = 'http://api.sr.se/api/rss/traffic/example-area'

      expect(sverigesRadio.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a file on public-api.sr.se', () => {
      const value = 'http://public-api.sr.se/rss/robots.txt'

      expect(sverigesRadio.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
