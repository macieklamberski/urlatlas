import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { jira } from './jira.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://acme.atlassian.net/activity?key=ABC', { key: 'jira:project' }],
  ['https://acme.atlassian.net/plugins/servlet/streams?key=ABC', { key: 'jira:project' }],
  [
    'https://acme.atlassian.net/plugins/servlet/streams?key=ABC&maxResults=10',
    { key: 'jira:project' },
  ],
  ['https://acme.atlassian.net/activity', { key: 'jira:site' }],
  ['https://acme.atlassian.net/plugins/servlet/streams', { key: 'jira:site' }],
  [
    'https://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC-12/ABC-12.xml',
    { key: 'jira:issue', format: 'rss' },
  ],
  [
    'http://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC-12/ABC-12.xml',
    { key: 'jira:issue', format: 'rss' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://acme.atlassian.net/plugins/servlet/streams?key=ABC',
    'https://acme.atlassian.net/activity?key=ABC',
  ],
  [
    'https://acme.atlassian.net/plugins/servlet/streams?key=ABC&maxResults=10',
    'https://acme.atlassian.net/activity?key=ABC&maxResults=10',
  ],
  ['https://acme.atlassian.net/plugins/servlet/streams', 'https://acme.atlassian.net/activity'],
]

const feedLeftAloneUrls = ['https://acme.atlassian.net/plugins/servlet/streams/?key=ABC']

const feedMainValues: Array<string> = [
  'https://acme.atlassian.net/activity?key=ABC',
  'https://acme.atlassian.net/activity',
  'https://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC-12/ABC-12.xml',
]

describe('jira', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(jira, [value, expected], false)
    })

    it('should return the site hint for an empty key', () => {
      const value = 'https://acme.atlassian.net/activity?key='
      const expected: FeedHint = { key: 'jira:site' }

      expect(jira.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an issue page', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a Confluence feed on a Cloud site', () => {
      const value = 'https://acme.atlassian.net/wiki/plugins/servlet/streams?key=DOCS'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a Confluence activity feed on a Cloud site', () => {
      const value = 'https://acme.atlassian.net/wiki/activity'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.atlassian.net/plugins/servlet/streams'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://atlassian.net/activity'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.acme.atlassian.net/plugins/servlet/streams'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a Data Center feed', () => {
      const value = 'https://jira.example.org/plugins/servlet/streams?key=ABC'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a Data Center activity feed', () => {
      const value = 'https://jira.example.org/activity'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of an issue key in lowercase with an underscore', () => {
      const value = 'https://acme.atlassian.net/si/jira.issueviews:issue-xml/abc_2-7/abc_2-7.xml'
      const expected: FeedHint = { key: 'jira:issue', format: 'rss' }

      expect(jira.getFeedHint(value)).toEqual(expected)
    })

    it('should return the hint of an issue key of one letter', () => {
      const value = 'https://acme.atlassian.net/si/jira.issueviews:issue-xml/A-12/A-12.xml'
      const expected: FeedHint = { key: 'jira:issue', format: 'rss' }

      expect(jira.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an issue key without an issue number', () => {
      const value = 'https://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC/ABC.xml'

      expect(jira.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(jira.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(jira, [value, expected], false)
    })

    it.each(feedMainValues)('should keep the main URL %s', (value) => {
      expectMainFeedUrl(jira, [value, value], false)
    })

    it('should return undefined for a Data Center feed', () => {
      const value = 'https://jira.example.org/plugins/servlet/streams?key=ABC'

      expect(jira.getMainFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the project feed under a base', () => {
      const value = jira.getFeedUrl('project', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
          key: 'ABC',
        },
      })
      const expected = 'https://jira.example.org/activity?key=ABC'

      expect(value).toBe(expected)
    })

    it('should build the site feed under a base with a context path', () => {
      const value = jira.getFeedUrl('site', {
        values: {
          scheme: 'https',
          host: 'example.org',
          base: ['jira'],
        },
      })
      const expected = 'https://example.org/jira/activity'

      expect(value).toBe(expected)
    })

    it('should build the issue feed under a base with a context path', () => {
      const value = jira.getFeedUrl('issue', {
        values: {
          scheme: 'https',
          host: 'example.org',
          base: ['jira'],
          key: 'ABC',
          number: '1',
        },
      })
      const expected = 'https://example.org/jira/si/jira.issueviews:issue-xml/ABC-1/ABC-1.xml'

      expect(value).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the issue feed with its rss hint', () => {
      const params = {
        scheme: 'https',
        host: 'jira.example.org',
        key: 'ABC',
        number: '1',
      }
      const value = jira.getFeedEntry('issue', { values: params, format: 'rss' })
      const expected: FeedEntry = {
        uri: 'https://jira.example.org/si/jira.issueviews:issue-xml/ABC-1/ABC-1.xml',
        hint: { key: 'jira:issue', format: 'rss' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should list the streams servlet spelling of a project feed', () => {
      const value = jira.getFeedSpellings('project', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
          key: 'ABC',
        },
      })
      const expected: FeedSpellings = {
        uri: [
          'https://jira.example.org/activity?key=ABC',
          'https://jira.example.org/plugins/servlet/streams?key=ABC',
        ],
        hint: { key: 'jira:project' },
      }

      expect(value).toEqual(expected)
    })

    it('should list the streams servlet spelling of a site feed', () => {
      const value = jira.getFeedSpellings('site', {
        values: {
          scheme: 'https',
          host: 'jira.example.org',
        },
      })
      const expected: FeedSpellings = {
        uri: [
          'https://jira.example.org/activity',
          'https://jira.example.org/plugins/servlet/streams',
        ],
        hint: { key: 'jira:site' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the site feed at the origin of a Cloud page', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'
      const expected = 'https://acme.atlassian.net/activity'
      const feedUrl = jira.forSite(value)?.getFeedUrl('site')

      expect(feedUrl).toBe(expected)
    })

    it('should build the project feed at the origin of a Cloud page', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'
      const expected = 'https://acme.atlassian.net/activity?key=ABC'
      const feedUrl = jira.forSite(value)?.getFeedUrl('project', { values: { key: 'ABC' } })

      expect(feedUrl).toBe(expected)
    })

    it('should build the issue feed at the origin of a Cloud page', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'
      const expected = 'https://acme.atlassian.net/si/jira.issueviews:issue-xml/ABC-1/ABC-1.xml'
      const feedUrl = jira
        .forSite(value)
        ?.getFeedUrl('issue', { values: { key: 'ABC', number: '1' } })

      expect(feedUrl).toBe(expected)
    })

    it('should build under the scheme of an http Cloud page', () => {
      const value = 'http://acme.atlassian.net/browse/ABC-1'
      const expected = 'http://acme.atlassian.net/activity?key=ABC'
      const feedUrl = jira.forSite(value)?.getFeedUrl('project', { values: { key: 'ABC' } })

      expect(feedUrl).toBe(expected)
    })

    it('should build at the origin of a Data Center page', () => {
      const value = 'https://jira.example.org/browse/ABC-1'
      const expected = 'https://jira.example.org/activity?key=ABC'
      const feedUrl = jira.forSite(value)?.getFeedUrl('project', { values: { key: 'ABC' } })

      expect(feedUrl).toBe(expected)
    })

    it('should build under a base given over the origin of the page', () => {
      const value = 'https://example.org/jira/browse/ABC-1'
      const params = {
        scheme: 'https',
        host: 'example.org',
        base: ['jira'],
      }
      const expected = 'https://example.org/jira/activity'
      const feedUrl = jira.forSite(value)?.getFeedUrl('site', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build at the origin of the page for a base left undefined', () => {
      const value = 'https://acme.atlassian.net/browse/ABC-1'
      const expected = 'https://acme.atlassian.net/activity'
      const feedUrl = jira.forSite(value)?.getFeedUrl('site', { values: { base: undefined } })

      expect(feedUrl).toBe(expected)
    })
  })
})
